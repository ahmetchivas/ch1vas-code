/* Keyboard sounds synthesized with the Web Audio API (no audio files needed). */

export const SOUND_PACKS = [
  'mechanical',
  'laptop',
  'typewriter',
  'soft',
  'clicky',
  'thock',
  'wood',
  'glass',
  'pop',
  'retro',
  'drop',
  'custom',
];

export const CUSTOM_SOUND_PACK = 'custom';

const CUSTOM_DB_NAME = 'ch1vas-code-sounds';
const CUSTOM_STORE = 'custom-sounds';
const CUSTOM_KEY = 'key-sound';
const CUSTOM_LS_KEY = 'ch1vas-custom-key-sound';
const MAX_CUSTOM_SOUND_BYTES = 10 * 1024 * 1024;

let audioContext = null;
let customSound = null; // { name, dataUrl, buffer }

function getAudioContext() {
  if (audioContext) {
    if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
    return audioContext;
  }
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  try {
    audioContext = new AudioCtor();
  } catch {
    audioContext = null;
  }
  return audioContext;
}

function openSoundDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    let request;
    try {
      request = indexedDB.open(CUSTOM_DB_NAME, 1);
    } catch (error) {
      reject(error);
      return;
    }
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(CUSTOM_STORE)) db.createObjectStore(CUSTOM_STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('IndexedDB open failed'));
  });
}

function idbRequest(mode, action) {
  return openSoundDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        let tx;
        try {
          tx = db.transaction(CUSTOM_STORE, mode);
          const request = action(tx.objectStore(CUSTOM_STORE));
          tx.oncomplete = () => resolve(request ? request.result : undefined);
          tx.onerror = () => reject(tx.error || new Error('IndexedDB transaction failed'));
          tx.onabort = () => reject(tx.error || new Error('IndexedDB transaction aborted'));
        } catch (error) {
          reject(error);
        }
      })
  );
}

async function readStoredCustomSound() {
  try {
    const idbEntry = await idbRequest('readonly', (store) => store.get(CUSTOM_KEY));
    if (idbEntry && typeof idbEntry.dataUrl === 'string') return idbEntry;
  } catch {
    /* Fall back to localStorage. */
  }
  try {
    const raw = localStorage.getItem(CUSTOM_LS_KEY);
    if (!raw) return null;
    const entry = JSON.parse(raw);
    return entry && typeof entry.dataUrl === 'string' ? entry : null;
  } catch {
    return null;
  }
}

async function writeStoredCustomSound(entry) {
  let saved = false;
  try {
    await idbRequest('readwrite', (store) => store.put(entry, CUSTOM_KEY));
    saved = true;
  } catch {
    /* Try localStorage below. */
  }
  if (!saved) {
    localStorage.setItem(CUSTOM_LS_KEY, JSON.stringify(entry));
    return;
  }
  try {
    localStorage.removeItem(CUSTOM_LS_KEY);
  } catch {
    /* ignore */
  }
}

async function eraseStoredCustomSound() {
  try {
    await idbRequest('readwrite', (store) => store.delete(CUSTOM_KEY));
  } catch {
    /* ignore */
  }
  try {
    localStorage.removeItem(CUSTOM_LS_KEY);
  } catch {
    /* ignore */
  }
}

function decodeCustomSound(dataUrl) {
  const ctx = getAudioContext();
  if (!ctx || typeof ctx.decodeAudioData !== 'function') return Promise.resolve(null);
  return fetch(dataUrl)
    .then((response) => response.arrayBuffer())
    .then(
      (arrayBuffer) =>
        new Promise((resolve, reject) => {
          try {
            const maybePromise = ctx.decodeAudioData(arrayBuffer, resolve, reject);
            if (maybePromise && typeof maybePromise.then === 'function') maybePromise.then(resolve, reject);
          } catch (error) {
            reject(error);
          }
        })
    );
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('File read failed'));
    reader.readAsDataURL(file);
  });
}

/** Load the saved custom key sound and decode it. Returns the file name or ''. */
export async function loadStoredCustomSound() {
  const entry = await readStoredCustomSound();
  if (!entry) {
    customSound = null;
    return '';
  }
  let buffer = null;
  try {
    buffer = await decodeCustomSound(entry.dataUrl);
  } catch {
    buffer = null;
  }
  customSound = { name: String(entry.name || 'sound'), dataUrl: entry.dataUrl, buffer };
  return customSound.name;
}

/** File name of the current custom sound, or '' when none is loaded. */
export function getCustomSoundName() {
  return customSound ? customSound.name : '';
}

/**
 * Store a new custom key sound from a File chosen by the user.
 * @param {File} file Audio file.
 * @returns {Promise<string>} File name when saved.
 */
export async function setCustomSoundFile(file) {
  if (!file) throw new Error('empty');
  if (file.size > MAX_CUSTOM_SOUND_BYTES) throw new Error('too-large');
  const typeOk = typeof file.type === 'string' && file.type.indexOf('audio/') === 0;
  const extOk = /\.(mp3|wav|ogg|oga|m4a|aac|flac|webm|opus)$/i.test(file.name || '');
  if (!typeOk && !extOk) throw new Error('unsupported');
  const dataUrl = await readFileAsDataUrl(file);
  if (!dataUrl || dataUrl.indexOf('data:') !== 0) throw new Error('unsupported');
  let buffer = null;
  try {
    buffer = await decodeCustomSound(dataUrl);
  } catch {
    buffer = null;
  }
  if (!buffer) throw new Error('decode');
  const entry = { name: String(file.name || 'sound'), dataUrl, type: file.type || '' };
  await writeStoredCustomSound(entry);
  customSound = { name: entry.name, dataUrl, buffer };
  return entry.name;
}

/** Remove the saved custom sound. */
export async function removeCustomSound() {
  customSound = null;
  await eraseStoredCustomSound();
}

function playCustomSound(ctx, level) {
  if (!customSound || !customSound.buffer) return;
  try {
    const source = ctx.createBufferSource();
    source.buffer = customSound.buffer;
    const gain = ctx.createGain();
    gain.gain.value = level;
    source.connect(gain).connect(ctx.destination);
    source.start(0);
  } catch {
    /* Audio is optional; never break typing. */
  }
}

function playTone(ctx, destination, { type = 'sine', from = 440, to = 220, duration = 0.05, gain = 0.2, start = 0 }) {
  const now = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(20, from), now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), now + duration);
  env.gain.setValueAtTime(Math.max(0.0001, gain), now);
  env.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(env).connect(destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playNoise(ctx, destination, { duration = 0.02, gain = 0.3, filterType = 'bandpass', frequency = 2000, q = 1, start = 0 }) {
  const now = ctx.currentTime + start;
  const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(frequency, now);
  filter.Q.setValueAtTime(q, now);
  const env = ctx.createGain();
  env.gain.setValueAtTime(Math.max(0.0001, gain), now);
  source.connect(filter).connect(env).connect(destination);
  source.start(now);
  source.stop(now + duration + 0.02);
}

/**
 * Play one key sound for the given pack.
 * @param {string} pack One of SOUND_PACKS.
 * @param {number} volume 0..1
 */
export function playKeySound(pack = 'mechanical', volume = 0.6) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const level = Math.max(0, Math.min(1, Number(volume) || 0));
  if (level <= 0) return;
  if (pack === CUSTOM_SOUND_PACK) {
    playCustomSound(ctx, level);
    return;
  }
  const master = ctx.createGain();
  master.gain.value = level;
  master.connect(ctx.destination);

  const pitch = 0.92 + Math.random() * 0.16;
  const variant = Math.random();

  try {
    if (pack === 'laptop') {
      // Soft, low membrane "thock".
      playTone(ctx, master, { type: 'sine', from: 190 * pitch, to: 95 * pitch, duration: 0.06, gain: 0.55, start: 0 });
      playNoise(ctx, master, { duration: 0.035, gain: 0.22, filterType: 'lowpass', frequency: 720 * pitch, start: 0 });
    } else if (pack === 'typewriter') {
      // Metallic clack with a bright hammer click.
      playTone(ctx, master, { type: 'triangle', from: 720 * pitch, to: 400 * pitch, duration: 0.1, gain: 0.3, start: 0 });
      playNoise(ctx, master, { duration: 0.022, gain: 0.45, filterType: 'highpass', frequency: 1600, start: 0 });
      playNoise(ctx, master, { duration: 0.06, gain: 0.18, filterType: 'bandpass', frequency: 3100, q: 2, start: 0.012 });
    } else if (pack === 'soft') {
      // Gentle muted tap.
      playTone(ctx, master, { type: 'sine', from: 440 * pitch, to: 320 * pitch, duration: 0.04, gain: 0.34, start: 0 });
      playNoise(ctx, master, { duration: 0.03, gain: 0.12, filterType: 'lowpass', frequency: 1800, start: 0 });
    } else if (pack === 'clicky') {
      // Sharp, high blue-switch click.
      playTone(ctx, master, { type: 'square', from: 2300 * pitch, to: 950 * pitch, duration: 0.022, gain: 0.14, start: 0 });
      playNoise(ctx, master, { duration: 0.014, gain: 0.5, filterType: 'bandpass', frequency: 4300 * pitch, q: 2.2, start: 0 });
      playNoise(ctx, master, { duration: 0.02, gain: 0.2, filterType: 'bandpass', frequency: 2700, q: 1.5, start: 0.018 });
    } else if (pack === 'thock') {
      // Deep, heavy keycap thud.
      playTone(ctx, master, { type: 'sine', from: 150 * pitch, to: 68 * pitch, duration: 0.075, gain: 0.62, start: 0 });
      playNoise(ctx, master, { duration: 0.04, gain: 0.3, filterType: 'lowpass', frequency: 430, start: 0 });
    } else if (pack === 'wood') {
      // Hollow wooden knock.
      playTone(ctx, master, { type: 'triangle', from: 330 * pitch, to: 150 * pitch, duration: 0.065, gain: 0.46, start: 0 });
      playTone(ctx, master, { type: 'sine', from: 115 * pitch, to: 80 * pitch, duration: 0.05, gain: 0.28, start: 0 });
      playNoise(ctx, master, { duration: 0.02, gain: 0.22, filterType: 'bandpass', frequency: 920 * pitch, q: 2, start: 0 });
    } else if (pack === 'glass') {
      // Bright glass ping.
      playTone(ctx, master, { type: 'sine', from: 2400 * pitch, to: 1850 * pitch, duration: 0.12, gain: 0.2, start: 0 });
      playTone(ctx, master, { type: 'sine', from: 3300 * pitch, to: 2900 * pitch, duration: 0.07, gain: 0.09, start: 0 });
      playNoise(ctx, master, { duration: 0.012, gain: 0.16, filterType: 'highpass', frequency: 3200, start: 0 });
    } else if (pack === 'pop') {
      // Bubble pop with a rising pitch.
      playTone(ctx, master, { type: 'sine', from: 360 * pitch, to: 920 * pitch, duration: 0.065, gain: 0.42, start: 0 });
      playNoise(ctx, master, { duration: 0.014, gain: 0.1, filterType: 'lowpass', frequency: 1400, start: 0 });
    } else if (pack === 'retro') {
      // Arcade chip blip.
      playTone(ctx, master, { type: 'square', from: 660 * pitch, to: 440 * pitch, duration: 0.065, gain: 0.11, start: 0 });
      playTone(ctx, master, { type: 'square', from: 220 * pitch, to: 220 * pitch, duration: 0.03, gain: 0.05, start: 0.015 });
    } else if (pack === 'drop') {
      // Water drop plink.
      playTone(ctx, master, { type: 'sine', from: 950 * pitch, to: 280 * pitch, duration: 0.11, gain: 0.34, start: 0 });
      playNoise(ctx, master, { duration: 0.015, gain: 0.1, filterType: 'bandpass', frequency: 1600, q: 1.5, start: 0 });
    } else {
      // Mechanical switch: sharp click plus plastic housing noise.
      playTone(ctx, master, { type: 'square', from: 1450 * pitch, to: 620 * pitch, duration: 0.03, gain: 0.16, start: 0 });
      playNoise(ctx, master, { duration: 0.022, gain: 0.5, filterType: 'bandpass', frequency: 2400 * pitch, q: 1.4, start: 0 });
      if (variant > 0.6) {
        playNoise(ctx, master, { duration: 0.02, gain: 0.18, filterType: 'bandpass', frequency: 1500, q: 1.2, start: 0.02 });
      }
    }
  } catch {
    /* Audio is optional; never break typing. */
  }

  setTimeout(() => {
    try {
      master.disconnect();
    } catch {
      /* ignore */
    }
  }, 600);
}
