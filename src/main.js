import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './styles.css';

import { Compartment, EditorState, Prec, StateEffect, StateField } from '@codemirror/state';
import {
  Decoration,
  EditorView,
  crosshairCursor,
  drawSelection,
  dropCursor,
  highlightActiveLine,
  highlightActiveLineGutter,
  highlightSpecialChars,
  keymap,
  lineNumbers,
  rectangularSelection,
} from '@codemirror/view';
import {
  copyLineDown,
  defaultKeymap,
  history,
  historyKeymap,
  indentLess,
  indentMore,
  indentWithTab,
  moveLineDown,
  moveLineUp,
  redo,
  selectAll,
  toggleComment,
  undo,
} from '@codemirror/commands';
import { highlightSelectionMatches, openSearchPanel, searchKeymap } from '@codemirror/search';
import {
  HighlightStyle,
  bracketMatching,
  indentOnInput,
  indentUnit,
  syntaxHighlighting,
} from '@codemirror/language';
import {
  autocompletion,
  closeBrackets,
  closeBracketsKeymap,
  completionKeymap,
} from '@codemirror/autocomplete';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { parser as htmlParser } from '@lezer/html';
import { tags as hl } from '@lezer/highlight';

import { icon, refreshIcons } from './icons.js';
import { DEFAULT_CSS, DEFAULT_HTML } from './sample.js';
import { applyStaticI18n, getEditorPhrases, getLanguage, setLanguage, t } from './i18n.js';
import { INSERT_BLOCKS, PAGE_TEMPLATES, PAGE_TEMPLATE_ORDER, makeBlankHtml, starterContent, titleFromFileName } from './templates.js';
import { BOOK_UNITS } from './book-apps.js';
import { BOOK_EXERCISES } from './book-exercises.js';
import { formatCss } from './format.js';
import { linter, forceLinting } from '@codemirror/lint';
import { makeCompletionSource } from './complete.js';
import { getDiagnostics, getQuickFixes } from './lint.js';
import {
  SOUND_PACKS,
  CUSTOM_SOUND_PACK,
  playKeySound,
  loadStoredCustomSound,
  setCustomSoundFile,
  removeCustomSound,
  getCustomSoundName,
} from './sounds.js';

/* ==================================================================
   Constants and helpers
================================================================== */

const THEME_KEY = 'ch1vas-theme';
const SETTINGS_KEY = 'ch1vas-settings';
const SAVE_FOLDER_KEY = 'ch1vas-save-folder';
const PROJECT_KEY = 'ch1vas-code-project-v2';
const APP_VERSION = '1.14.0';
const THEME_IDS = ['dark', 'light', 'midnight', 'forest', 'ocean', 'sepia', 'sunset'];
const LIGHT_THEME_IDS = new Set(['light', 'sepia']);
const THEME_SWATCH_COLORS = {
  dark: ['#1e1e1e', '#2d2d2d', '#569cd6', '#ce9178'],
  light: ['#ffffff', '#ececec', '#005cc5', '#22863a'],
  midnight: ['#0b1220', '#14213a', '#7aa2f7', '#e0af68'],
  forest: ['#0f1a13', '#1b2d21', '#7bc98b', '#e6c07b'],
  ocean: ['#06181f', '#0b2430', '#4cc9f0', '#f2c46d'],
  sepia: ['#f6efe0', '#eadcc4', '#9a5b2a', '#4f6b3a'],
  sunset: ['#1a1017', '#261822', '#ff8fb3', '#ffd166'],
};
const MODES = ['code', 'split', 'live'];
const DEVICE_PRESETS = {
  desktop: { label: 'Desktop', width: 100 },
  laptop: { label: 'Laptop', width: 1280 },
  tablet: { label: 'Tablet', width: 768 },
  mobile: { label: 'Mobile', width: 375 },
};
const CUSTOM_WIDTH_MIN = 240;
const CUSTOM_WIDTH_MAX = 2560;
const AUTO_COLLAPSE_WIDTH = 1000;
const IS_MAC = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
const MOD_KEY = IS_MAC ? '⌘' : 'Ctrl';
const SHIFT_KEY = IS_MAC ? '⇧' : 'Shift';

const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
}

function escapeText(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function normalizeText(value) {
  return String(value).replace(/\s+/g, ' ').trim();
}

function normalizeTheme(theme) {
  return THEME_IDS.includes(theme) ? theme : 'dark';
}

function isLightTheme(theme) {
  return LIGHT_THEME_IDS.has(theme);
}

function loadSettings() {
  const defaults = { soundEnabled: true, soundPack: 'mechanical', soundVolume: 0.6, wordWrap: false };
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return defaults;
    return {
      soundEnabled: typeof saved.soundEnabled === 'boolean' ? saved.soundEnabled : defaults.soundEnabled,
      soundPack: SOUND_PACKS.includes(saved.soundPack) ? saved.soundPack : defaults.soundPack,
      soundVolume:
        typeof saved.soundVolume === 'number' && Number.isFinite(saved.soundVolume)
          ? clamp(saved.soundVolume, 0, 1)
          : defaults.soundVolume,
      wordWrap: typeof saved.wordWrap === 'boolean' ? saved.wordWrap : defaults.wordWrap,
    };
  } catch {
    return defaults;
  }
}

function loadSaveFolder() {
  try {
    return localStorage.getItem(SAVE_FOLDER_KEY) || '';
  } catch {
    return '';
  }
}

const VOID_TAGS = new Set([
  'AREA', 'BASE', 'BR', 'COL', 'EMBED', 'HR', 'IMG', 'INPUT', 'LINK', 'META', 'PARAM', 'SOURCE', 'TRACK', 'WBR',
]);

const INLINE_TEXT_TAGS = new Set([
  'ABBR', 'B', 'BDI', 'BDO', 'BR', 'CITE', 'CODE', 'DATA', 'DFN', 'EM', 'I', 'INS', 'KBD', 'MARK', 'Q', 'S', 'SAMP',
  'SMALL', 'SPAN', 'STRONG', 'SUB', 'SUP', 'TIME', 'U', 'VAR', 'WBR',
]);

const NO_TEXT_EDIT_TAGS = new Set([
  'HTML', 'HEAD', 'BODY', 'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'IFRAME', 'SVG', 'CANVAS', 'VIDEO', 'AUDIO',
  'OBJECT', 'UL', 'OL', 'DL', 'TABLE', 'THEAD', 'TBODY', 'TFOOT', 'TR', 'SELECT', 'OPTGROUP', 'OPTION', 'TEXTAREA',
]);

const BASIC_STYLE_PROPS = [
  'color', 'background', 'font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'text-align',
  'margin', 'padding', 'border', 'display', 'width', 'height',
];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function $(id) {
  return document.getElementById(id);
}

const FILE_TYPES = {
  html: { type: 'html', label: 'HTML', language: 'html' },
  css: { type: 'css', label: 'CSS', language: 'css' },
  js: { type: 'js', label: 'JS', language: 'javascript' },
};
const FILE_NAME_RE = /^[A-Za-z0-9][A-Za-z0-9._-]*\.(html|css|js)$/;

function fileExtension(id) {
  const match = String(id).match(/\.([A-Za-z0-9]+)$/);
  return match ? match[1].toLowerCase() : '';
}

function isHtmlFileId(id) {
  return fileExtension(id) === 'html';
}

function metaForFile(id) {
  const info = FILE_TYPES[fileExtension(id)] || FILE_TYPES.html;
  return { id, ...info };
}

function loadProject() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(PROJECT_KEY) || 'null');
  } catch {
    saved = null;
  }

  const savedFiles = saved && typeof saved.files === 'object' && saved.files ? saved.files : null;
  const hasSavedProject = Boolean(savedFiles);

  let ids;
  if (hasSavedProject) {
    ids = Array.isArray(saved.order)
      ? saved.order.filter((id) => typeof savedFiles[id] === 'string' && FILE_NAME_RE.test(id))
      : [];
    for (const id of Object.keys(savedFiles)) {
      if (typeof savedFiles[id] === 'string' && FILE_NAME_RE.test(id) && !ids.includes(id)) ids.push(id);
    }
  } else {
    ids = ['index.html', 'style.css'];
  }

  ids = Array.from(new Set(ids));
  const hasSavedFiles = hasSavedProject && ids.length > 0;

  // Old versions opened with a full demo project. Treat the untouched demo as
  // an empty first-run project so the editor now starts on a blank page.
  const isUntouchedDemo =
    hasSavedFiles &&
    ids.length === 2 &&
    ids.includes('index.html') &&
    ids.includes('style.css') &&
    savedFiles['index.html'] === DEFAULT_HTML &&
    savedFiles['style.css'] === DEFAULT_CSS;
  const useSaved = hasSavedFiles && !isUntouchedDemo;

  const files = {};
  for (const id of ids) {
    let content;
    if (useSaved && typeof savedFiles[id] === 'string') content = savedFiles[id];
    else if (id === 'index.html') content = makeBlankHtml(t('newPage.defaultTitle'));
    else if (id === 'style.css') content = starterContent('css');
    else content = starterContent(fileExtension(id), id);
    files[id] = { ...metaForFile(id), content, saved: content };
  }

  const htmlIds = ids.filter(isHtmlFileId);
  const activeCandidate =
    saved && typeof saved.activeFile === 'string' && ids.includes(saved.activeFile) ? saved.activeFile : null;
  const activeFile = activeCandidate || (ids.includes('index.html') ? 'index.html' : htmlIds[0] || ids[0] || null);
  const previewCandidate =
    saved && typeof saved.previewFile === 'string' && htmlIds.includes(saved.previewFile) ? saved.previewFile : null;
  const previewFile = previewCandidate || (htmlIds.includes('index.html') ? 'index.html' : htmlIds[0] || null);

  return { files, order: ids, activeFile, previewFile };
}

const initialProject = loadProject();

/* ==================================================================
   DOM references
================================================================== */

const refs = {
  appShell: document.querySelector('.app-shell'),
  welcomeScreen: $('welcome-screen'),
  welcomeVersion: $('welcome-version'),
  menubar: $('menubar'),
  themeToggle: $('theme-toggle'),
  modeSwitch: $('mode-switch'),
  panelToggle: $('panel-toggle'),
  saveState: $('save-state'),
  saveStateText: $('save-state-text'),
  refreshPreview: $('refresh-preview'),
  openBrowser: $('open-browser'),
  exportProject: $('export-project'),
  saveProject: $('save-project'),
  newFileBtn: $('new-file-btn'),
  deleteFileBtn: $('delete-file-btn'),
  newDialog: $('new-dialog'),
  newDialogClose: $('new-dialog-close'),
  newDialogCancel: $('new-dialog-cancel'),
  newDialogCreate: $('new-dialog-create'),
  templateList: $('template-list'),
  newPageName: $('new-page-name'),
  newPageError: $('new-page-error'),
  fileDialog: $('file-dialog'),
  fileForm: $('file-form'),
  fileDialogClose: $('file-dialog-close'),
  fileDialogCancel: $('file-dialog-cancel'),
  newFileName: $('new-file-name'),
  newFileError: $('new-file-error'),
  confirmDialog: $('confirm-dialog'),
  confirmTitle: $('confirm-title'),
  confirmMessage: $('confirm-message'),
  confirmCancel: $('confirm-cancel'),
  confirmOk: $('confirm-ok'),
  findDialog: $('find-dialog'),
  findDialogClose: $('find-dialog-close'),
  findQuery: $('find-query'),
  findReplaceQuery: $('replace-query'),
  findMatchCase: $('find-match-case'),
  findStatus: $('find-status'),
  findFileName: $('find-file-name'),
  findNext: $('find-next'),
  findReplace: $('find-replace'),
  findReplaceAll: $('find-replace-all'),
  findCancel: $('find-cancel'),
  workspace: $('workspace'),
  stageBody: $('stage-body'),
  splitter: $('splitter'),
  previewDeviceBar: $('preview-device-bar'),
  devicePresets: $('device-presets'),
  previewWidthInput: $('preview-width-input'),
  previewCanvas: $('preview-canvas'),
  tabbar: $('tabbar'),
  editorEl: $('editor'),
  previewPane: $('preview-pane'),
  frame: $('preview-frame'),
  previewConsole: $('preview-console'),
  consoleToggle: $('console-toggle'),
  consoleClear: $('console-clear'),
  consoleBody: $('console-body'),
  consoleBadge: $('console-badge'),
  formatCssBtn: $('format-css'),
  quickFixBtn: $('quick-fix'),
  fileList: $('file-list'),
  filesMeta: $('files-meta'),
  domTree: $('dom-tree'),
  domCount: $('dom-count'),
  cssRules: $('css-rules'),
  cssCount: $('css-count'),
  cssTarget: $('css-target'),
  propsBody: $('properties-body'),
  propsTagLabel: $('props-tag-label'),
  copySelector: $('copy-selector'),
  duplicateElement: $('duplicate-element'),
  deleteElement: $('delete-element'),
  statusPath: $('status-path'),
  statusCursor: $('status-cursor'),
  statusLang: $('status-lang'),
  statusSync: $('status-sync'),
  statusSyncText: $('status-sync-text'),
  toastStack: $('toast-stack'),
  dialog: $('info-dialog'),
  dialogContent: $('dialog-content'),
  dialogClose: $('dialog-close'),
  settingsBtn: $('settings-btn'),
  settingsDialog: $('settings-dialog'),
  settingsContent: $('settings-content'),
  settingsClose: $('settings-close'),
  bookDialog: $('book-dialog'),
  bookClose: $('book-close'),
  bookTabs: $('book-tabs'),
  bookSearch: $('book-search'),
  bookList: $('book-list'),
  updateDialog: $('update-dialog'),
  updateContent: $('update-content'),
};
refs.modeButtons = Array.from(refs.modeSwitch.querySelectorAll('.view-btn'));
refs.deviceButtons = Array.from(refs.devicePresets.querySelectorAll('.device-btn'));
refs.langSwitch = $('lang-switch');
refs.langButtons = Array.from(refs.langSwitch.querySelectorAll('.lang-btn'));

/* ==================================================================
   State
================================================================== */

const state = {
  files: initialProject.files,
  fileOrder: initialProject.order,
  activeFile: initialProject.activeFile,
  previewFile: initialProject.previewFile,
  language: getLanguage(),
  mode: 'split',
  split: 50,
  theme: normalizeTheme(document.documentElement.dataset.theme),
  settings: loadSettings(),
  saveFolder: loadSaveFolder(),
  dirHandle: null,
  sidebarCollapsed: window.innerWidth < AUTO_COLLAPSE_WIDTH,
  previewReady: false,
  previewDevice: 'desktop',
  previewWidth: null,
  selectedPath: null,
  domCollapsed: new Set(),
  domExpanded: new Set(),
  showWelcome: true,
};

const editorStates = {};
const editorScroll = {};
const themeCompartment = new Compartment();
const phrasesCompartment = new Compartment();
const wrapCompartment = new Compartment();
let view = null;
let previewTimer = null;
let pendingScroll = null;
let propRaf = 0;
let autoCollapsedPanels = state.sidebarCollapsed;
let applyingFromInspector = false;
let sourceMismatchAt = 0;
let autosaveTimer = null;
let chromeSignature = '';
let lastCursorText = '';
let lastSyncText = '';
let previewSyncing = null;
let previewGeneration = 0;
let previewLogs = [];
let consoleOpen = false;
let pendingConfirmAction = null;
let newPageNameTouched = false;
let newPageTemplate = 'blank';
let newProjectFromWelcome = false;
let findMatch = null;
let currentInfoKind = null;

/* ==================================================================
   CodeMirror
================================================================== */

const highlightStyle = HighlightStyle.define([
  { tag: [hl.comment], color: 'var(--syn-comment)', fontStyle: 'italic' },
  { tag: hl.tagName, color: 'var(--syn-tag)' },
  { tag: hl.attributeName, color: 'var(--syn-attr)' },
  { tag: [hl.attributeValue, hl.string], color: 'var(--syn-string)' },
  { tag: [hl.number, hl.unit, hl.color, hl.atom], color: 'var(--syn-number)' },
  { tag: hl.propertyName, color: 'var(--syn-property)' },
  { tag: hl.keyword, color: 'var(--syn-keyword)' },
  { tag: [hl.className, hl.labelName], color: 'var(--syn-class)' },
  { tag: [hl.angleBracket, hl.punctuation, hl.bracket, hl.operator], color: 'var(--syn-punctuation)' },
  { tag: hl.meta, color: 'var(--syn-meta)' },
  { tag: [hl.variableName, hl.definition(hl.variableName)], color: 'var(--syn-property)' },
  { tag: hl.invalid, color: 'var(--err)' },
]);

function makeEditorTheme(isLight) {
  return EditorView.theme(
    {
      '&': {
        height: '100%',
        backgroundColor: 'var(--editor-bg)',
        color: 'var(--code-text)',
        fontSize: '12.5px',
      },
      '.cm-scroller': {
        fontFamily: 'var(--mono)',
        lineHeight: '1.55',
        padding: '8px 0 32px',
      },
      '.cm-content': {
        caretColor: 'var(--cursor)',
        padding: '0 0 0 2px',
      },
      '.cm-line': {
        padding: '0 14px 0 8px',
      },
      '.cm-gutters': {
        backgroundColor: 'var(--editor-bg)',
        color: 'var(--line-number)',
        border: 'none',
        borderRight: '1px solid var(--border-soft)',
        paddingLeft: '6px',
      },
      '.cm-lineNumbers .cm-gutterElement': {
        padding: '0 10px 0 4px',
        minWidth: '36px',
        fontSize: '11px',
      },
      '.cm-activeLineGutter': {
        backgroundColor: 'transparent',
        color: 'var(--line-number-active)',
      },
      '.cm-activeLine': {
        backgroundColor: 'var(--line-active)',
      },
      '&.cm-focused': {
        outline: 'none',
      },
      '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection':
        {
          backgroundColor: 'var(--sel-bg)',
        },
      '.cm-cursor, .cm-dropCursor': {
        borderLeftColor: 'var(--cursor)',
        borderLeftWidth: '1.5px',
      },
      '.cm-matchingBracket': {
        backgroundColor: 'transparent',
        outline: '1px solid var(--border-strong)',
        color: 'inherit',
      },
      '.cm-nonmatchingBracket': {
        color: 'var(--err)',
      },
      '.cm-panels': {
        backgroundColor: 'var(--panel-head)',
        color: 'var(--text)',
        borderColor: 'var(--border)',
      },
      '.cm-panels.cm-panels-top': {
        borderBottom: '1px solid var(--border)',
      },
      '.cm-textfield': {
        backgroundColor: 'var(--panel-alt)',
        border: '1px solid var(--border-strong)',
        color: 'var(--text)',
        borderRadius: '0',
        padding: '3px 6px',
        fontSize: '11.5px',
      },
      '.cm-textfield:focus': {
        borderColor: 'var(--focus)',
        outline: 'none',
      },
      '.cm-button': {
        backgroundImage: 'none',
        backgroundColor: 'var(--panel)',
        border: '1px solid var(--border-strong)',
        color: 'var(--text)',
        borderRadius: '0',
        padding: '3px 8px',
        fontSize: '11px',
        cursor: 'pointer',
      },
      '.cm-button:hover': {
        backgroundColor: 'var(--hover)',
        color: 'var(--text-strong)',
      },
      '.cm-tooltip': {
        backgroundColor: 'var(--menu-bg)',
        border: '1px solid var(--border-strong)',
        color: 'var(--text)',
        borderRadius: '0',
      },
      '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
        backgroundColor: 'var(--selected)',
        color: 'var(--text-strong)',
      },
    },
    { dark: !isLight },
  );
}

const setFindHighlight = StateEffect.define();
const findHighlightField = StateField.define({
  create() {
    return Decoration.set([]);
  },
  update(deco, tr) {
    deco = deco.map(tr.changes);
    for (const effect of tr.effects) {
      if (!effect.is(setFindHighlight)) continue;
      deco = effect.value
        ? Decoration.set([Decoration.mark({ class: 'cm-find-match' }).range(effect.value.from, effect.value.to)])
        : Decoration.set([]);
    }
    return deco;
  },
  provide: (field) => EditorView.decorations.from(field),
});

function hasUnclosedQuote(text) {
  let quote = null;
  for (const ch of text) {
    if (quote) {
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    }
  }
  return quote !== null;
}

/* Dreamweaver-like Tab: close the tag at the cursor. */
function handleHtmlTabClose(editorView) {
  const editorState = editorView.state;
  const sel = editorState.selection.main;
  if (!sel.empty) return false;
  const pos = sel.head;
  const line = editorState.doc.lineAt(pos);
  const before = editorState.doc.sliceString(line.from, pos);
  const after = editorState.doc.sliceString(pos, line.to);

  const openMatch = before.match(/<([A-Za-z][A-Za-z0-9-]*)((?:\s[^<>]*)?)$/);
  if (openMatch) {
    const tag = openMatch[1];
    const attrs = openMatch[2] || '';
    if (hasUnclosedQuote(attrs) || /=\s*$/.test(attrs)) return false;
    const trailing = attrs.match(/\s+$/);
    const insertPos = trailing ? pos - trailing[0].length : pos;
    const selfClosing = /\/\s*$/.test(attrs);
    if (selfClosing || VOID_TAGS.has(tag.toUpperCase())) {
      editorView.dispatch({
        changes: { from: insertPos, to: pos, insert: '>' },
        selection: { anchor: insertPos + 1 },
        userEvent: 'input.complete',
        scrollIntoView: true,
      });
      return true;
    }
    // Dreamweaver-like Tab: insert the opening and closing tag together.
    const closePos = pos + 1 + `</${tag}>`.length;
    editorView.dispatch({
      changes: { from: pos, insert: `></${tag}>` },
      selection: { anchor: pos + 1 },
      userEvent: 'input.complete',
      scrollIntoView: true,
    });
    return true;
  }

  const completeMatch = before.match(/<([A-Za-z][A-Za-z0-9-]*)((?:\s[^<>]*)?)>$/);
  if (completeMatch) {
    const tag = completeMatch[1];
    const attrs = completeMatch[2] || '';
    if (hasUnclosedQuote(attrs) || /\/\s*$/.test(attrs)) return false;
    if (VOID_TAGS.has(tag.toUpperCase())) return false;
    if (after.trim() !== '') return false;
    const rest = editorState.doc.sliceString(pos, Math.min(editorState.doc.length, pos + 240));
    if (new RegExp(`^\\s*</${tag}\\s*>`, 'i').test(rest)) return false;
    editorView.dispatch({
      changes: { from: pos, insert: `</${tag}>` },
      selection: { anchor: pos },
      userEvent: 'input.complete',
      scrollIntoView: true,
    });
    return true;
  }
  return false;
}

function makeEditorState(content, language) {
  return EditorState.create({
    doc: content,
    extensions: [
      lineNumbers(),
      highlightActiveLineGutter(),
      highlightSpecialChars(),
      history(),
      drawSelection(),
      dropCursor(),
      EditorState.allowMultipleSelections.of(true),
      EditorState.tabSize.of(2),
      indentUnit.of('  '),
      indentOnInput(),
      bracketMatching(),
      closeBrackets(),
      autocompletion({ override: [makeCompletionSource(language)] }),
      rectangularSelection(),
      crosshairCursor(),
      highlightActiveLine(),
      highlightSelectionMatches(),
      findHighlightField,
      language === 'html' ? Prec.highest(keymap.of([{ key: 'Tab', run: handleHtmlTabClose }])) : [],
      Prec.highest(syntaxHighlighting(highlightStyle)),
      themeCompartment.of(makeEditorTheme(isLightTheme(state.theme))),
      phrasesCompartment.of(EditorState.phrases.of(getEditorPhrases())),
      wrapCompartment.of(state.settings.wordWrap ? EditorView.lineWrapping : []),
      language === 'css' ? css() : language === 'javascript' ? javascript() : html(),
      linter(makeLintSource(language), { delay: 450 }),
      keymap.of([
        ...closeBracketsKeymap,
        ...defaultKeymap,
        ...searchKeymap,
        ...historyKeymap,
        ...completionKeymap,
        indentWithTab,
      ]),
      EditorView.contentAttributes.of({
        'aria-label': language === 'css' ? 'CSS code editor' : 'HTML code editor',
        spellcheck: 'false',
      }),
      EditorView.updateListener.of(handleEditorUpdate),
    ],
  });
}

function makeLintSource(language) {
  return (targetView) => {
    const text = targetView.state.doc.toString();
    const result = [];
    for (const item of getDiagnostics(text, language)) {
      let from = Math.max(0, Math.min(item.from, text.length));
      let to = Math.max(0, Math.min(item.to, text.length));
      if (to <= from) {
        if (from > 0) from -= 1;
        else to = Math.min(text.length, from + 1);
      }
      if (to <= from) continue;
      const diagnostic = {
        from,
        to,
        severity: item.severity || 'error',
        message: t(item.messageKey, item.params || {}),
      };
      if (item.fix) {
        diagnostic.actions = [{ name: t('lint.fix'), apply: (target) => applyEditorFixes(target, [item.fix]) }];
      }
      result.push(diagnostic);
    }
    return result;
  };
}

function applyEditorFixes(targetView, fixes) {
  if (!targetView || !fixes || !fixes.length) return false;
  const length = targetView.state.doc.length;
  const changes = fixes
    .map((fix) => ({
      from: Math.max(0, Math.min(fix.from, length)),
      to: Math.max(0, Math.min(fix.to, length)),
      insert: fix.insert,
    }))
    .filter((change) => change.from <= change.to)
    .sort((a, b) => a.from - b.from || a.to - b.to);
  if (!changes.length) return false;
  targetView.dispatch({ changes });
  return true;
}

function formatActiveDocument() {
  const file = state.files[state.activeFile];
  if (!view || !file) return;
  if (file.language !== 'css') {
    toast(t('toast.formatCssOnly'), 'warn', 'TriangleAlert');
    return;
  }
  const current = view.state.doc.toString();
  const formatted = formatCss(current);
  if (!formatted || formatted === current) {
    toast(t('toast.formatNoChange'), 'info', 'CircleCheck');
    return;
  }
  view.dispatch({ changes: { from: 0, to: current.length, insert: formatted } });
  editorStates[state.activeFile] = view.state;
  state.files[state.activeFile].content = view.state.doc.toString();
  scheduleAutosave();
  toast(t('toast.formatted'), 'success', 'Braces');
}

function applyQuickFixes() {
  if (!view) return;
  const file = state.files[state.activeFile];
  if (!file) return;
  const fixes = getQuickFixes(view.state.doc.toString(), file.language);
  if (!fixes.length) {
    toast(t('toast.noFixes'), 'info', 'CircleCheck');
    return;
  }
  applyEditorFixes(view, fixes);
  toast(t('toast.fixesApplied', { count: fixes.length }), 'success', 'Wrench');
}

function updateEditorWrap() {
  if (!view) return;
  const spec = { effects: wrapCompartment.reconfigure(state.settings.wordWrap ? EditorView.lineWrapping : []) };
  for (const id of state.fileOrder) {
    if (id !== state.activeFile && editorStates[id]) {
      editorStates[id] = editorStates[id].update(spec).state;
    }
  }
  view.dispatch(spec);
  editorStates[state.activeFile] = view.state;
}

function initEditor() {
  for (const id of state.fileOrder) {
    const file = state.files[id];
    editorStates[id] = makeEditorState(file.content, file.language);
  }
  view = new EditorView({
    state: editorStates[state.activeFile] || makeEditorState('', 'html'),
    parent: refs.editorEl,
  });
}

/* Keyboard sounds: every key press (typing, Backspace, Tab, arrows, etc.). */
function handleGlobalKeySound(event) {
  if (!event || !state.settings.soundEnabled) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.isComposing) return;
  const key = event.key;
  if (!key || key === 'Unidentified' || key === 'Dead' || key === 'Process') return;
  playKeySound(state.settings.soundPack, state.settings.soundVolume);
}

function updateEditorTheme() {
  if (!view) return;
  const spec = { effects: themeCompartment.reconfigure(makeEditorTheme(isLightTheme(state.theme))) };
  for (const id of state.fileOrder) {
    if (id !== state.activeFile && editorStates[id]) {
      editorStates[id] = editorStates[id].update(spec).state;
    }
  }
  view.dispatch(spec);
  editorStates[state.activeFile] = view.state;
}

function updateEditorLanguage() {
  if (!view) return;
  const spec = { effects: phrasesCompartment.reconfigure(EditorState.phrases.of(getEditorPhrases())) };
  for (const id of state.fileOrder) {
    if (id !== state.activeFile && editorStates[id]) {
      editorStates[id] = editorStates[id].update(spec).state;
    }
  }
  view.dispatch(spec);
  editorStates[state.activeFile] = view.state;
}

function handleEditorUpdate(update) {
  if (update.docChanged) {
    const file = state.files[state.activeFile];
    if (file) file.content = update.state.doc.toString();
    syncDirtyChrome();
    if (!applyingFromInspector) {
      schedulePreviewUpdate();
      scheduleAutosave();
    }
  }
  if (update.docChanged || update.selectionSet) updateCursorStatus();
}

function updateCursorStatus() {
  if (!view) return;
  const head = view.state.selection.main.head;
  const line = view.state.doc.lineAt(head);
  const col = head - line.from + 1;
  const text = t('status.lncol', { line: line.number, col });
  if (text === lastCursorText) return;
  lastCursorText = text;
  refs.statusCursor.textContent = text;
}

/* ==================================================================
   Files, tabs, save state
================================================================== */

function getPreviewFileId() {
  if (state.previewFile && state.files[state.previewFile] && isHtmlFileId(state.previewFile)) return state.previewFile;
  const fallback = state.fileOrder.find(isHtmlFileId) || '';
  state.previewFile = fallback || null;
  return fallback;
}

function getHtmlFileIds() {
  return state.fileOrder.filter(isHtmlFileId);
}

function hasUnsavedChanges() {
  return state.fileOrder.some((id) => state.files[id] && state.files[id].content !== state.files[id].saved);
}

function renderFileList() {
  refs.filesMeta.textContent = t(state.fileOrder.length === 1 ? 'files.countOne' : 'files.countMany', {
    count: state.fileOrder.length,
  });
  refs.fileList.innerHTML = state.fileOrder
    .map((id) => {
      const file = state.files[id];
      if (!file) return '';
      const active = id === state.activeFile;
      const dirty = file.content !== file.saved;
      const preview = id === getPreviewFileId();
      const title = preview
        ? t('files.openPreviewTitle', { id })
        : t('files.openTitle', { id });
      return `
      <button class="file-row${active ? ' is-active' : ''}" type="button" role="option" aria-selected="${active}" data-file="${escapeHtml(id)}" title="${escapeHtml(title)}">
        <span class="file-name">${escapeHtml(id)}</span>
        <span class="file-type">${escapeHtml(file.label)}</span>
        ${dirty ? `<span class="dirty-mark" aria-label="${escapeHtml(t('toolbar.unsaved'))}">*</span>` : ''}
      </button>`;
    })
    .join('');
}

function renderTabs() {
  const previousScroll = refs.tabbar.scrollLeft;
  refs.tabbar.innerHTML = state.fileOrder
    .map((id) => {
      const file = state.files[id];
      if (!file) return '';
      const active = id === state.activeFile;
      const dirty = file.content !== file.saved;
      return `
      <button class="tab${active ? ' is-active' : ''}" type="button" role="tab" aria-selected="${active}" data-file="${escapeHtml(id)}" title="${escapeHtml(file.label)} · ${escapeHtml(id)}">
        <span>${escapeHtml(id)}</span>${dirty ? `<span class="dirty-mark" aria-label="${escapeHtml(t('toolbar.unsaved'))}">*</span>` : ''}
      </button>`;
    })
    .join('');
  refs.tabbar.scrollLeft = previousScroll;
  const activeTab = refs.tabbar.querySelector('.tab.is-active');
  if (activeTab) {
    const left = activeTab.offsetLeft;
    const right = left + activeTab.offsetWidth;
    if (left < refs.tabbar.scrollLeft) refs.tabbar.scrollLeft = left;
    else if (right > refs.tabbar.scrollLeft + refs.tabbar.clientWidth) refs.tabbar.scrollLeft = right - refs.tabbar.clientWidth;
  }
}

function updateSaveState() {
  const dirty = hasUnsavedChanges();
  refs.saveState.classList.toggle('is-dirty', dirty);
  refs.saveStateText.textContent = t(dirty ? 'toolbar.unsaved' : 'toolbar.saved');
  if (hasWritableFolderTarget()) {
    refs.saveState.title = t('toolbar.saveStateFolder', { folder: currentFolderLabel() });
  }
}

function currentFolderLabel() {
  return state.saveFolder || (state.dirHandle && state.dirHandle.name) || '';
}

function dirtySignature() {
  let signature = '';
  for (const id of state.fileOrder) {
    const file = state.files[id];
    signature += file && file.content !== file.saved ? '1' : '0';
  }
  return signature;
}

function syncDirtyChrome() {
  const signature = dirtySignature();
  if (signature === chromeSignature) return;
  chromeSignature = signature;
  renderFileList();
  renderTabs();
  updateSaveState();
}

function refreshFileChrome() {
  chromeSignature = dirtySignature();
  renderFileList();
  renderTabs();
  updateSaveState();
}

function updateFileStatus() {
  const file = state.files[state.activeFile];
  refs.statusLang.textContent = file?.label || 'HTML';
  updateCursorStatus();
}

function openFile(id) {
  if (!state.files[id] || id === state.activeFile || !view) return;

  if (state.activeFile) {
    editorScroll[state.activeFile] = view.scrollDOM.scrollTop;
    editorStates[state.activeFile] = view.state;
  }
  if (isHtmlFileId(id) && state.files[id].content.trim() === '') {
    const skeleton = starterContent('html', id);
    state.files[id].content = skeleton;
    editorStates[id] = makeEditorState(skeleton, 'html');
    editorScroll[id] = 0;
  }
  state.activeFile = id;
  view.setState(editorStates[id]);
  const targetScroll = editorScroll[id] ?? 0;
  view.scrollDOM.scrollTop = targetScroll;

  let previewChanged = false;
  if (isHtmlFileId(id) && state.previewFile !== id) {
    state.previewFile = id;
    state.selectedPath = null;
    state.domCollapsed.clear();
    state.domExpanded.clear();
    previewChanged = true;
  }

  renderFileList();
  renderTabs();
  updateFileStatus();
  updateMenuStates();
  if (previewChanged) {
    setPreviewTitle();
    updatePreview({ preserveScroll: false });
  }
  scheduleAutosave();

  requestAnimationFrame(() => {
    if (!view) return;
    view.requestMeasure();
    view.scrollDOM.scrollTop = targetScroll;
    view.focus();
  });
}

function buildProjectPayload() {
  const payload = {
    files: {},
    order: [...state.fileOrder],
    activeFile: state.activeFile,
    previewFile: getPreviewFileId(),
  };
  for (const id of state.fileOrder) {
    if (state.files[id]) payload.files[id] = state.files[id].content;
  }
  return payload;
}

function persistProject({ refresh = true } = {}) {
  let persisted = true;
  try {
    localStorage.setItem(PROJECT_KEY, JSON.stringify(buildProjectPayload()));
  } catch {
    persisted = false;
  }
  if (persisted) {
    for (const id of state.fileOrder) state.files[id].saved = state.files[id].content;
  }
  if (refresh) refreshFileChrome();
  return persisted;
}

function scheduleAutosave() {
  if (autosaveTimer) clearTimeout(autosaveTimer);
  autosaveTimer = setTimeout(() => {
    autosaveTimer = null;
    persistProject({ refresh: true });
  }, 500);
}

function isElectronBridge() {
  return Boolean(
    window.ch1vasDesktop &&
      typeof window.ch1vasDesktop.saveFiles === 'function' &&
      typeof window.ch1vasDesktop.pickFolder === 'function',
  );
}

function hasWritableFolderTarget() {
  return isElectronBridge() ? Boolean(state.saveFolder) : Boolean(state.dirHandle);
}

function persistSaveFolder() {
  try {
    localStorage.setItem(SAVE_FOLDER_KEY, state.saveFolder || '');
  } catch {
    /* The chosen folder still works in this session. */
  }
}

async function chooseSaveFolder() {
  if (isElectronBridge()) {
    try {
      const folder = await window.ch1vasDesktop.pickFolder();
      if (!folder) return false;
      state.saveFolder = folder;
      persistSaveFolder();
      updateSaveState();
      return true;
    } catch (error) {
      toast(t('toast.saveFolderError', { message: String(error?.message || error) }), 'warn', 'TriangleAlert');
      return false;
    }
  }
  if (typeof window.showDirectoryPicker === 'function') {
    try {
      const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
      state.dirHandle = handle;
      state.saveFolder = handle.name;
      persistSaveFolder();
      updateSaveState();
      return true;
    } catch (error) {
      if (error && error.name === 'AbortError') return false;
      toast(t('toast.saveFolderError', { message: String(error?.message || error) }), 'warn', 'TriangleAlert');
      return false;
    }
  }
  return false;
}

async function writeProjectToFolder() {
  const ids = state.fileOrder.filter((id) => state.files[id]);
  if (!ids.length) return { ok: false, error: 'No files' };
  if (isElectronBridge() && state.saveFolder) {
    try {
      const files = ids.map((id) => ({ name: id, content: state.files[id].content }));
      const result = await window.ch1vasDesktop.saveFiles(state.saveFolder, files);
      if (!result || !result.ok) return { ok: false, error: (result && result.error) || 'Write failed' };
      return { ok: true, folder: state.saveFolder, count: ids.length };
    } catch (error) {
      return { ok: false, error: String(error?.message || error) };
    }
  }
  if (state.dirHandle) {
    try {
      for (const id of ids) {
        const handle = await state.dirHandle.getFileHandle(id, { create: true });
        const writable = await handle.createWritable();
        await writable.write(state.files[id].content);
        await writable.close();
      }
      return { ok: true, folder: state.dirHandle.name, count: ids.length };
    } catch (error) {
      return { ok: false, error: String(error?.message || error) };
    }
  }
  return { ok: false, error: 'No folder' };
}

function toastFolderSaved(result) {
  toast(
    t(result.count === 1 ? 'toast.savedToFolderOne' : 'toast.savedToFolder', { count: result.count, folder: result.folder }),
    'success',
    'CircleCheck',
  );
}

async function saveProject() {
  if (autosaveTimer) {
    clearTimeout(autosaveTimer);
    autosaveTimer = null;
  }
  const persisted = persistProject({ refresh: true });
  if (!hasWritableFolderTarget()) {
    const chosen = await chooseSaveFolder();
    if (!chosen) {
      if (persisted) toast(t('toast.savedLocalOnlyFolder'), 'success', 'CircleCheck');
      else toast(t('toast.savedLocalOnly'), 'warn', 'TriangleAlert');
      return persisted;
    }
  }
  const result = await writeProjectToFolder();
  if (result.ok) {
    toastFolderSaved(result);
    return true;
  }
  toast(t('toast.saveFolderError', { message: result.error }), 'warn', 'TriangleAlert');
  return persisted;
}

async function saveProjectAs() {
  if (autosaveTimer) {
    clearTimeout(autosaveTimer);
    autosaveTimer = null;
  }
  const persisted = persistProject({ refresh: true });
  const chosen = await chooseSaveFolder();
  if (!chosen) return false;
  const result = await writeProjectToFolder();
  if (result.ok) {
    toastFolderSaved(result);
    return true;
  }
  toast(t('toast.saveFolderError', { message: result.error }), 'warn', 'TriangleAlert');
  return persisted;
}

/* ==================================================================
   Welcome screen, new project and open project
================================================================== */

function loadProjectFiles(filesMap, ids, { folder = '' } = {}) {
  if (autosaveTimer) {
    clearTimeout(autosaveTimer);
    autosaveTimer = null;
  }
  const files = {};
  for (const id of ids) {
    const content = typeof filesMap[id] === 'string' ? filesMap[id] : '';
    files[id] = { ...metaForFile(id), content, saved: content };
  }
  state.files = files;
  state.fileOrder = [...ids];
  const htmlIds = ids.filter(isHtmlFileId);
  state.activeFile = ids.includes('index.html') ? 'index.html' : htmlIds[0] || ids[0] || null;
  state.previewFile = htmlIds.includes('index.html') ? 'index.html' : htmlIds[0] || null;
  state.selectedPath = null;
  state.domCollapsed.clear();
  state.domExpanded.clear();
  for (const key of Object.keys(editorStates)) delete editorStates[key];
  for (const key of Object.keys(editorScroll)) delete editorScroll[key];
  for (const id of ids) editorStates[id] = makeEditorState(files[id].content, files[id].language);
  if (view) {
    view.setState(editorStates[state.activeFile] || makeEditorState('', 'html'));
    view.scrollDOM.scrollTop = 0;
  }
  state.saveFolder = folder || '';
  persistSaveFolder();
  persistProject({ refresh: true });
  updateFileStatus();
  updateMenuStates();
  setPreviewTitle();
  updatePreview({ preserveScroll: false });
  enterEditor();
}

function enterEditor() {
  state.showWelcome = false;
  if (refs.appShell) refs.appShell.classList.remove('is-welcome');
  if (refs.welcomeScreen) refs.welcomeScreen.hidden = true;
  scheduleAutosave();
  requestAnimationFrame(() => {
    if (view) {
      view.requestMeasure();
      view.focus({ preventScroll: true });
    }
    refreshSelectedInspector();
  });
}

function startNewProject() {
  state.saveFolder = '';
  persistSaveFolder();
  loadProjectFiles(
    { 'index.html': makeBlankHtml(t('newPage.defaultTitle')), 'style.css': starterContent('css') },
    ['index.html', 'style.css'],
  );
  toast(t('toast.newProject'), 'success', 'FolderOpen');
}

async function openProject() {
  if (isElectronBridge() && typeof window.ch1vasDesktop.openFolder === 'function') {
    try {
      const result = await window.ch1vasDesktop.openFolder();
      if (!result) return false;
      if (result.error) {
        toast(t('toast.projectOpenError', { message: result.error }), 'warn', 'TriangleAlert');
        return false;
      }
      const sourceFiles = result.files && typeof result.files === 'object' ? result.files : {};
      const order = Array.isArray(result.order) && result.order.length ? result.order : Object.keys(sourceFiles);
      const ids = order.filter((id) => typeof sourceFiles[id] === 'string' && FILE_NAME_RE.test(id));
      if (!ids.length) {
        toast(t('toast.openNoFiles'), 'warn', 'TriangleAlert');
        return false;
      }
      loadProjectFiles(sourceFiles, ids, { folder: result.folder });
      toast(t('toast.projectOpened', { count: ids.length, folder: result.folder }), 'success', 'FolderOpen');
      return true;
    } catch (error) {
      toast(t('toast.projectOpenError', { message: String(error?.message || error) }), 'warn', 'TriangleAlert');
      return false;
    }
  }
  // In the browser the last project is saved in the app, so continue it.
  persistProject({ refresh: true });
  enterEditor();
  return true;
}

function setWelcomeTab(tab) {
  const target = tab === 'info' ? 'info' : 'home';
  if (!refs.welcomeScreen) return;
  refs.welcomeScreen.querySelectorAll('[data-welcome-tab]').forEach((button) => {
    const active = button.dataset.welcomeTab === target;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  refs.welcomeScreen.querySelectorAll('[data-welcome-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.welcomePanel !== target;
  });
}

function updateWelcomeInfo() {
  if (refs.welcomeVersion) refs.welcomeVersion.textContent = t('welcome.version', { version: APP_VERSION });
}

function mimeForFile(id) {
  const ext = fileExtension(id);
  if (ext === 'css') return 'text/css;charset=utf-8';
  if (ext === 'js') return 'text/javascript;charset=utf-8';
  return 'text/html;charset=utf-8';
}

function triggerDownload(id) {
  const file = state.files[id];
  if (!file) return;
  const blob = new Blob([file.content], { type: mimeForFile(id) });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = id;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function downloadFile(id) {
  if (!state.files[id]) return;
  triggerDownload(id);
  toast(t('toast.downloaded', { id }), 'success', 'Download');
}

function exportProject() {
  const ids = state.fileOrder.filter((id) => state.files[id]);
  if (!ids.length) return;
  ids.forEach((id, index) => {
    if (index === 0) triggerDownload(id);
    else setTimeout(() => triggerDownload(id), index * 160);
  });
  toast(t(ids.length === 1 ? 'toast.exportingOne' : 'toast.exportingMany', { count: ids.length }), 'success', 'Download');
}

/* ==================================================================
   Live preview
================================================================== */

function buildConsoleHook() {
  const fallbackLabel = JSON.stringify(t('preview.imageFallback'));
  return `<script data-ch1-internal="true">
(function () {
  var GEN = ${previewGeneration};
  var FALLBACK_LABEL = ${fallbackLabel};
  function fmt(value) {
    if (value === undefined) return 'undefined';
    if (value === null) return 'null';
    if (typeof value === 'string') return value;
    if (typeof value === 'number' || typeof value === 'boolean') return String(value);
    if (value instanceof Error) return value.message || String(value);
    try {
      var text = JSON.stringify(value);
      if (text !== undefined) return text;
    } catch (error) {}
    return String(value);
  }
  function send(level, args) {
    try {
      var text = Array.prototype.map.call(args, fmt).join(' ').slice(0, 2000);
      parent.postMessage({ ch1vasConsole: true, gen: GEN, level: level, text: text }, '*');
    } catch (error) {}
  }
  ['log', 'info', 'warn', 'error'].forEach(function (level) {
    var original = console[level];
    console[level] = function () {
      send(level, arguments);
      try {
        if (original) original.apply(console, arguments);
      } catch (error) {}
    };
  });
  function escapeXml(value) {
    return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function swapImage(img) {
    if (!img || img.tagName !== 'IMG' || img.getAttribute('data-ch1-fallback')) return;
    img.setAttribute('data-ch1-fallback', 'true');
    var width = parseInt(img.getAttribute('width') || '', 10) || img.naturalWidth || img.width || 320;
    var height = parseInt(img.getAttribute('height') || '', 10) || img.naturalHeight || img.height || 200;
    if (!width || width > 2400) width = 320;
    if (!height || height > 2400) height = 200;
    var label = escapeXml((img.getAttribute('alt') || FALLBACK_LABEL).slice(0, 60));
    var fontSize = Math.max(11, Math.min(18, Math.round(width / 18)));
    var centerX = Math.round(width / 2);
    var centerY = Math.round(height / 2);
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '">' +
      '<rect width="100%" height="100%" fill="#e2e8f0"/>' +
      '<g fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="' + (centerX - 24) + '" y="' + (centerY - 34) + '" width="48" height="36" rx="4"/>' +
      '<path d="M' + (centerX - 16) + ' ' + (centerY + 2) + ' l10 -12 l8 8 l6 -5 l10 9"/>' +
      '<circle cx="' + (centerX + 12) + '" cy="' + (centerY - 24) + '" r="3"/>' +
      '</g>' +
      '<text x="50%" y="' + (centerY + 28) + '" text-anchor="middle" font-family="Arial, sans-serif" font-size="' + fontSize + '" fill="#475569">' + (label || escapeXml(FALLBACK_LABEL)) + '</text>' +
      '</svg>';
    img.removeAttribute('srcset');
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  window.addEventListener('error', function (event) {
    var target = event && event.target;
    if (target && target.tagName === 'IMG') {
      swapImage(target);
      return;
    }
    if (target && target !== window && target.tagName) return;
    var message = (event && event.message) || 'Error';
    var where = event && event.lineno ? ' (line ' + event.lineno + ')' : '';
    send('error', [message + where]);
  }, true);
  window.addEventListener('unhandledrejection', function (event) {
    var reason = event && event.reason;
    send('error', ['Promise: ' + fmt(reason)]);
  });
})();
</script>`;
}

// Inline project JS files that the page loads with a relative <script src>.
function inlineLocalScripts(html) {
  return html.replace(
    /<script\b([^>]*?)\bsrc\s*=\s*["'](?:\.\/)?([A-Za-z0-9][A-Za-z0-9._-]*\.js)["']([^>]*)>\s*<\/script>/gi,
    (match, before, name, after) => {
      const file = state.files[name];
      if (!file || fileExtension(name) !== 'js') return match;
      const safe = String(file.content || '').replace(/<\/script/gi, '<\\/script');
      return `<script${before}${after} data-ch1-inlined="${name}">\n${safe}\n</script>`;
    },
  );
}

function buildPreviewDocument({ standalone = false } = {}) {
  const htmlSource = state.files[getPreviewFileId()]?.content ?? '';
  const cssSource = state.files['style.css']?.content ?? '';
  const safeCss = cssSource.replace(/<\/style/gi, '<\\/style');
  const styleTag = `<style data-ch1-preview-style data-ch1-internal="true">\n${safeCss}\n</style>`;
  const hook = buildConsoleHook();
  let output = htmlSource.replace(
    /<link\b[^>]*href\s*=\s*["'](?:\.\/)?style\.css["'][^>]*>/gi,
    '',
  );
  const headMatch = /<head\b[^>]*>/i.exec(output);
  if (headMatch) {
    const insert = `${headMatch[0]}\n${hook}\n${styleTag}`;
    output = `${output.slice(0, headMatch.index)}${insert}${output.slice(headMatch.index + headMatch[0].length)}`;
  } else {
    output = `${hook}\n${styleTag}\n${output}`;
  }
  if (standalone) output = inlineLocalScripts(output);
  return output;
}

function buildBrowserDocument() {
  const fileId = getPreviewFileId();
  if (!fileId) return null;
  let html = buildPreviewDocument({ standalone: true });
  if (!/<title\b[^>]*>/i.test(html)) {
    const titleTag = `<title>${escapeHtml(fileId)}</title>`;
    const headMatch = /<head\b[^>]*>/i.exec(html);
    if (headMatch) {
      html = `${html.slice(0, headMatch.index + headMatch[0].length)}\n${titleTag}${html.slice(headMatch.index + headMatch[0].length)}`;
    } else {
      html = `${titleTag}\n${html}`;
    }
  }
  return { html, fileId };
}

// Open the current page in the system browser. The desktop app serves it from
// a local 127.0.0.1 address; the web version opens a new tab.
async function openInBrowser() {
  const doc = buildBrowserDocument();
  if (!doc) {
    toast(t('toast.openBrowserNoHtml'), 'warn', 'TriangleAlert');
    return;
  }
  if (isElectronBridge() && typeof window.ch1vasDesktop.openInBrowser === 'function') {
    try {
      const result = await window.ch1vasDesktop.openInBrowser(doc.html);
      if (result && result.ok) {
        toast(t('toast.openedInBrowser', { file: doc.fileId }), 'success', 'ExternalLink');
        return;
      }
      toast(t('toast.openBrowserFailed', { message: (result && result.error) || 'Error' }), 'warn', 'TriangleAlert');
      return;
    } catch (error) {
      toast(t('toast.openBrowserFailed', { message: String(error?.message || error) }), 'warn', 'TriangleAlert');
      return;
    }
  }
  const url = URL.createObjectURL(new Blob([doc.html], { type: 'text/html;charset=utf-8' }));
  const opened = window.open(url, '_blank');
  if (!opened) {
    URL.revokeObjectURL(url);
    toast(t('toast.openBrowserBlocked'), 'warn', 'TriangleAlert');
    return;
  }
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  toast(t('toast.openedInBrowser', { file: doc.fileId }), 'success', 'ExternalLink');
}

function renderConsole() {
  if (!refs.consoleBody || !refs.consoleBadge) return;
  const errors = previewLogs.filter((entry) => entry.level === 'error').length;
  refs.consoleBadge.textContent = String(previewLogs.length);
  refs.consoleBadge.hidden = previewLogs.length === 0;
  refs.consoleBadge.classList.toggle('is-error', errors > 0);
  if (!consoleOpen) return;
  refs.consoleBody.innerHTML = previewLogs.length
    ? previewLogs
        .map((entry) => `<div class="console-line console-${escapeHtml(entry.level)}">${escapeHtml(entry.text)}</div>`)
        .join('')
    : `<div class="console-empty">${escapeHtml(t('console.empty'))}</div>`;
  refs.consoleBody.scrollTop = refs.consoleBody.scrollHeight;
}

function setConsoleOpen(open) {
  consoleOpen = Boolean(open);
  if (refs.previewConsole) refs.previewConsole.classList.toggle('is-open', consoleOpen);
  if (refs.consoleToggle) refs.consoleToggle.setAttribute('aria-expanded', String(consoleOpen));
  if (refs.consoleBody) refs.consoleBody.hidden = !consoleOpen;
  renderConsole();
}

function clearPreviewConsole() {
  previewLogs = [];
  renderConsole();
}

function addPreviewLog(level, text) {
  const safeLevel = ['log', 'info', 'warn', 'error'].includes(level) ? level : 'log';
  if (previewLogs.length >= 200) previewLogs.shift();
  previewLogs.push({ level: safeLevel, text: String(text ?? '') });
  renderConsole();
}

function handlePreviewMessage(event) {
  if (!refs.frame || event.source !== refs.frame.contentWindow) return;
  const data = event.data;
  if (!data || data.ch1vasConsole !== true || data.gen !== previewGeneration) return;
  addPreviewLog(data.level, data.text);
}

function readPreviewScroll() {
  try {
    const win = refs.frame.contentWindow;
    if (!win) return [0, 0];
    return [win.scrollX || 0, win.scrollY || 0];
  } catch {
    return [0, 0];
  }
}

function setPreviewSync(syncing) {
  if (previewSyncing !== syncing) {
    previewSyncing = syncing;
    refs.statusSync.classList.toggle('is-updating', syncing);
  }
  const text = t(syncing ? 'status.syncing' : 'status.synced');
  if (text === lastSyncText) return;
  lastSyncText = text;
  refs.statusSyncText.textContent = text;
}

function setPreviewTitle(fileId = getPreviewFileId()) {
  refs.frame.title = t('preview.frameTitle', { file: fileId || '—' });
}

function updatePreview({ preserveScroll = true } = {}) {
  clearTimeout(previewTimer);
  pendingScroll = preserveScroll && state.previewReady ? readPreviewScroll() : null;
  previewGeneration += 1;
  previewLogs = [];
  renderConsole();
  setPreviewSync(true);
  refs.frame.srcdoc = buildPreviewDocument();
}

function schedulePreviewUpdate() {
  setPreviewSync(true);
  clearTimeout(previewTimer);
  previewTimer = setTimeout(() => updatePreview({ preserveScroll: true }), 120);
}

function refreshPreviewManually() {
  updatePreview({ preserveScroll: true });
  toast(t('toast.previewRefreshed'), 'info', 'RefreshCw');
}

function handlePreviewLoad() {
  const doc = refs.frame.contentDocument;
  if (!doc || !doc.documentElement) return;

  if (pendingScroll) {
    try {
      const target = pendingScroll;
      refs.frame.contentWindow.scrollTo({ top: target[1], left: target[0], behavior: 'instant' });
    } catch {
      /* Scroll restore is best-effort. */
    }
  }
  pendingScroll = null;

  state.previewReady = true;
  bindPreview(doc);
  setPreviewSync(false);
  restoreSelection(doc);
}

/* ----- Responsive preview width ----- */

function applyPreviewWidth({ resetScroll = false } = {}) {
  const preset = DEVICE_PRESETS[state.previewDevice] || DEVICE_PRESETS.desktop;
  let width = '100%';
  if (state.previewDevice === 'custom' && state.previewWidth) width = `${state.previewWidth}px`;
  else if (preset.width !== 100) width = `${preset.width}px`;
  refs.frame.style.width = width;
  refs.previewPane.dataset.device = state.previewDevice;
  refs.deviceButtons.forEach((button) => {
    const active = button.dataset.device === state.previewDevice;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  if (resetScroll && refs.previewCanvas) refs.previewCanvas.scrollLeft = 0;
  requestAnimationFrame(() => refreshSelectedInspector());
}

function setPreviewDevice(device) {
  if (!DEVICE_PRESETS[device] || device === state.previewDevice) return;
  state.previewDevice = device;
  state.previewWidth = null;
  refs.previewWidthInput.value = '';
  refs.previewWidthInput.classList.remove('is-invalid');
  applyPreviewWidth({ resetScroll: true });
}

function handlePreviewWidthInput() {
  const raw = refs.previewWidthInput.value.trim();
  if (raw === '') {
    refs.previewWidthInput.classList.remove('is-invalid');
    return;
  }
  const value = Number(raw);
  const valid = /^\d{3,4}$/.test(raw) && value >= CUSTOM_WIDTH_MIN && value <= CUSTOM_WIDTH_MAX;
  refs.previewWidthInput.classList.toggle('is-invalid', !valid);
  if (!valid) return;
  state.previewDevice = 'custom';
  state.previewWidth = value;
  applyPreviewWidth({ resetScroll: true });
}

function commitPreviewWidthInput() {
  const raw = refs.previewWidthInput.value.trim();
  const value = Number(raw);
  if (/^\d+$/.test(raw) && value >= CUSTOM_WIDTH_MIN && value <= CUSTOM_WIDTH_MAX) {
    state.previewDevice = 'custom';
    state.previewWidth = value;
    refs.previewWidthInput.value = String(value);
    refs.previewWidthInput.classList.remove('is-invalid');
    applyPreviewWidth({ resetScroll: true });
    return;
  }
  refs.previewWidthInput.classList.remove('is-invalid');
  refs.previewWidthInput.value = state.previewDevice === 'custom' && state.previewWidth ? String(state.previewWidth) : '';
}

function findPreviewTarget(node) {
  if (!node || typeof node.closest !== 'function') return null;
  return node.closest('body *') || node.closest('body');
}

function bindPreview(doc) {
  const overlay = doc.createElement('style');
  overlay.setAttribute('data-ch1-internal', 'true');
  overlay.id = 'ch1-selection-style';
  overlay.textContent = `
    [data-ch1-selected] { outline: 1px solid #6e7781 !important; outline-offset: 2px !important; }
    [data-ch1-hover]:not([data-ch1-selected]) { outline: 1px dotted #9a9a9a !important; outline-offset: 2px !important; }
  `;
  (doc.head || doc.documentElement).appendChild(overlay);

  let hovered = null;

  doc.addEventListener('mouseover', (event) => {
    const target = findPreviewTarget(event.target);
    if (hovered && hovered !== target) hovered.removeAttribute('data-ch1-hover');
    hovered = target;
    if (target && !target.hasAttribute('data-ch1-selected')) target.setAttribute('data-ch1-hover', '');
  });

  doc.addEventListener('mouseout', (event) => {
    const target = findPreviewTarget(event.target);
    if (!target) return;
    const next = event.relatedTarget;
    if (next && typeof target.contains === 'function' && target.contains(next)) return;
    target.removeAttribute('data-ch1-hover');
    if (hovered === target) hovered = null;
  });

  doc.addEventListener(
    'click',
    (event) => {
      const anchor = typeof event.target.closest === 'function' ? event.target.closest('a[href]') : null;
      if (anchor) event.preventDefault();
      const target = findPreviewTarget(event.target);
      if (target) {
        event.preventDefault();
        selectElement(target);
      }
    },
    true,
  );

  doc.addEventListener('submit', (event) => event.preventDefault(), true);

  doc.addEventListener('keydown', (event) => {
    const mod = event.metaKey || event.ctrlKey;
    const key = event.key.toLowerCase();
    const targetTag = event.target && event.target.tagName ? event.target.tagName.toUpperCase() : '';
    const editableTarget = /^(INPUT|TEXTAREA|SELECT)$/.test(targetTag) || Boolean(event.target && event.target.isContentEditable);
    if (!mod && !event.altKey && !editableTarget && (event.key === 'Delete' || event.key === 'Backspace')) {
      event.preventDefault();
      deleteSelectedElement();
      return;
    }
    if (mod && !event.altKey && key === 'd' && !editableTarget) {
      event.preventDefault();
      duplicateSelectedElement();
      return;
    }
    if (!mod || event.altKey) return;
    if (key === 's') {
      event.preventDefault();
      saveProject();
    } else if (key === '1' || key === '2' || key === '3') {
      event.preventDefault();
      setMode(MODES[Number(key) - 1]);
    } else if (key === 'b') {
      event.preventDefault();
      manualTogglePanels();
    }
  });
}

/* ==================================================================
   Selection, DOM tree, CSS list, properties, tag path
================================================================== */

function getElementPath(el) {
  const path = [];
  let current = el;
  const root = el.ownerDocument.documentElement;
  while (current && current !== root) {
    const parent = current.parentElement;
    if (!parent) break;
    path.unshift(Array.prototype.indexOf.call(parent.children, current));
    current = parent;
  }
  return path;
}

function resolvePath(doc, path) {
  if (!doc || !Array.isArray(path)) return null;
  let current = doc.documentElement;
  for (const index of path) {
    if (!current || !current.children[index]) return null;
    current = current.children[index];
  }
  return current;
}

function parsePath(value) {
  if (value === '' || value === undefined || value === null) return [];
  return String(value)
    .split('.')
    .filter((part) => part !== '')
    .map(Number);
}

function pathKey(path) {
  return path.length ? path.join('.') : 'root';
}

function samePath(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  return a.every((value, index) => value === b[index]);
}

function getSelectedElement() {
  if (!state.previewReady || !state.selectedPath) return null;
  const doc = refs.frame.contentDocument;
  if (!doc) return null;
  return resolvePath(doc, state.selectedPath);
}

function selectElement(el) {
  if (!el || el.nodeType !== 1) return;
  const doc = el.ownerDocument;

  doc.querySelectorAll('[data-ch1-selected], [data-ch1-hover]').forEach((node) => {
    node.removeAttribute('data-ch1-selected');
    node.removeAttribute('data-ch1-hover');
  });
  el.setAttribute('data-ch1-selected', '');
  state.selectedPath = getElementPath(el);

  let ancestor = el;
  while (ancestor && ancestor.nodeType === 1) {
    const key = pathKey(getElementPath(ancestor));
    state.domCollapsed.delete(key);
    state.domExpanded.add(key);
    ancestor = ancestor.parentElement;
  }

  renderDomTree({ scrollToSelected: true });
  renderCssRules(el);
  renderProperties(el);
  renderStatusPath(el);
}

function restoreSelection(doc) {
  let el = resolvePath(doc, state.selectedPath);
  if (!el || el.nodeType !== 1) {
    el = doc.querySelector('h1') || doc.body?.querySelector('*') || doc.body || doc.documentElement;
  }
  selectElement(el);
}

function shortElementName(el) {
  const tag = el.tagName.toLowerCase();
  const id = el.id ? `#${el.id}` : '';
  const classes = el.classList.length ? `.${Array.from(el.classList).slice(0, 2).join('.')}` : '';
  return `${tag}${id}${classes}`;
}

function buildCssSelector(el) {
  let selector = el.tagName.toLowerCase();
  if (el.id) selector += `#${el.id}`;
  for (const className of el.classList) selector += `.${className}`;
  return selector;
}

function renderDomTree({ scrollToSelected = false } = {}) {
  const doc = refs.frame.contentDocument;
  if (!doc || !doc.documentElement) {
    refs.domTree.innerHTML = `<div class="dom-placeholder">${escapeHtml(t('dom.waiting'))}</div>`;
    refs.domCount.textContent = '0';
    return;
  }

  const previousScroll = refs.domTree.scrollTop;
  const allNodes = Array.from(doc.documentElement.querySelectorAll('*')).filter(
    (node) => !node.hasAttribute('data-ch1-internal'),
  );
  refs.domCount.textContent = String(allNodes.length + 1);
  refs.domTree.innerHTML =
    '<div class="dom-doctype">&lt;!DOCTYPE html&gt;</div>' +
    buildDomMarkup(doc.documentElement, [], 0);
  refreshIcons(refs.domTree);
  refs.domTree.scrollTop = previousScroll;

  if (!scrollToSelected) return;
  refs.domTree.scrollLeft = 0;
  const row = refs.domTree.querySelector('.dom-row.is-selected');
  if (!row || !refs.domTree.clientHeight) return;

  const treeRect = refs.domTree.getBoundingClientRect();
  const rowRect = row.getBoundingClientRect();
  let delta = 0;
  if (rowRect.top < treeRect.top + 4) delta = rowRect.top - treeRect.top - 6;
  else if (rowRect.bottom > treeRect.bottom - 4) delta = rowRect.bottom - treeRect.bottom + 6;
  refs.domTree.scrollTop = Math.max(0, refs.domTree.scrollTop + delta);
}

function buildDomMarkup(el, path, depth) {
  const key = pathKey(path);
  const children = Array.from(el.children).filter((child) => !child.hasAttribute('data-ch1-internal'));
  const hasChildren = children.length > 0;
  const defaultCollapsed = el.tagName === 'HEAD' || depth >= 3;
  const collapsed =
    hasChildren && (state.domCollapsed.has(key) || (defaultCollapsed && !state.domExpanded.has(key)));
  const selected = samePath(path, state.selectedPath);
  const tag = el.tagName.toLowerCase();

  const idPart = el.id ? `<span class="dom-id">#${escapeHtml(el.id)}</span>` : '';
  const classNames = Array.from(el.classList);
  const classPart = classNames.length
    ? `<span class="dom-class">${classNames
        .slice(0, 2)
        .map((name) => `.${escapeHtml(name)}`)
        .join('')}${classNames.length > 2 ? '…' : ''}</span>`
    : '';

  const toggle = hasChildren
    ? `<button class="dom-toggle" type="button" tabindex="-1" data-dom-toggle="${key}" aria-label="${escapeHtml(t(collapsed ? 'dom.expand' : 'dom.collapse', { tag }))}">${icon(collapsed ? 'ChevronRight' : 'ChevronDown')}</button>`
    : '<span class="dom-toggle is-leaf"></span>';

  let markup = `
    <div class="dom-row${selected ? ' is-selected' : ''}" role="treeitem" data-path="${path.join('.')}"${hasChildren ? ` aria-expanded="${!collapsed}"` : ''} style="padding-left:${6 + depth * 11}px">
      ${toggle}
      <span class="dom-node"><span class="dom-punct">&lt;</span><span class="dom-tag">${tag}</span>${idPart}${classPart}<span class="dom-punct">&gt;</span></span>
    </div>`;

  if (hasChildren && !collapsed) {
    markup += children.map((child, index) => buildDomMarkup(child, [...path, index], depth + 1)).join('');
  }
  return markup;
}

function renderCssRules(el) {
  const matched = el ? getMatchedRules(el) : [];
  refs.cssCount.textContent = String(BASIC_STYLE_PROPS.length);
  refs.cssTarget.textContent = el ? shortElementName(el) : '—';

  if (!el) {
    refs.cssRules.innerHTML = `<div class="css-empty">${escapeHtml(t('css.selectPrompt'))}</div>`;
    return;
  }

  const computed = el.ownerDocument.defaultView.getComputedStyle(el);
  const rows = buildBasicStyleRows(el, matched, computed);
  refs.cssRules.innerHTML =
    `<div class="css-edit-head"><span>${escapeHtml(t('css.property'))}</span><span>${escapeHtml(t('css.value'))}</span></div>` +
    rows
      .map((row) => {
        const source = row.rule
          ? `${t('css.from', { selector: row.rule.selector })}${row.rule.context ? ` · ${row.rule.context}` : ''}`
          : t('css.computed');
        return `
      <div class="css-row">
        <label class="css-prop" for="css-field-${row.prop}">${escapeHtml(row.prop)}</label>
        <input class="css-input" id="css-field-${row.prop}" data-prop="${row.prop}" type="text" spellcheck="false" autocomplete="off" value="${escapeHtml(row.value)}" title="${escapeHtml(source)}">
      </div>`;
      })
      .join('');
}

/* ----- Small CSS parser with source positions for editing ----- */

function readCssBlockAt(text, openIndex, limit) {
  let depth = 0;
  let quote = null;
  for (let i = openIndex; i < limit; i += 1) {
    const ch = text[i];
    if (quote) {
      if (ch === '\\') i += 1;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      if (depth === 0) return { innerStart: openIndex + 1, innerEnd: i, closeBrace: i };
    }
  }
  return { innerStart: openIndex + 1, innerEnd: limit, closeBrace: limit - 1 };
}

function scanCssDeclarations(text, start, end) {
  const declarations = [];
  let segStart = start;
  let quote = null;
  let parens = 0;

  for (let i = start; i <= end; i += 1) {
    const ch = i < end ? text[i] : ';';
    if (quote) {
      if (ch === '\\') i += 1;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '(') {
      parens += 1;
      continue;
    }
    if (ch === ')') {
      parens = Math.max(0, parens - 1);
      continue;
    }
    if (ch !== ';' || parens !== 0) continue;

    const seg = text.slice(segStart, i);
    const colon = seg.indexOf(':');
    if (colon > 0) {
      const beforeColon = seg.slice(0, colon);
      const prop = beforeColon.trim();
      const rawValue = seg.slice(colon + 1);
      const lead = rawValue.length - rawValue.trimStart().length;
      const value = rawValue.trim();
      if (prop && value) {
        const leadingSpace = seg.length - seg.trimStart().length;
        const valueStart = segStart + colon + 1 + lead;
        declarations.push({
          prop,
          value,
          propStart: segStart + leadingSpace,
          valueStart,
          valueEnd: valueStart + value.length,
          semiEnd: i < end ? i + 1 : i,
        });
      }
    }
    segStart = i + 1;
  }

  return declarations;
}

function parseCssRules(cssText) {
  // Blank comments but keep their length so offsets still point into cssText.
  const clean = cssText.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '));
  const rules = [];
  let order = 0;

  function walk(start, end, context) {
    let i = start;
    while (i < end) {
      while (i < end && /[\s;}]/.test(clean[i])) i += 1;
      if (i >= end) break;

      let j = i;
      let quote = null;
      let brace = -1;
      let semicolon = -1;
      for (; j < end; j += 1) {
        const ch = clean[j];
        if (quote) {
          if (ch === '\\') j += 1;
          else if (ch === quote) quote = null;
          continue;
        }
        if (ch === '"' || ch === "'") quote = ch;
        else if (ch === ';') {
          semicolon = j;
          break;
        } else if (ch === '{') {
          brace = j;
          break;
        }
      }

      if (semicolon !== -1) {
        i = semicolon + 1;
        continue;
      }
      if (brace === -1) break;

      const preludeStart = i;
      const prelude = clean.slice(i, brace).trim().replace(/\s+/g, ' ');
      const block = readCssBlockAt(clean, brace, end);

      if (prelude) {
        if (/^@(media|supports|layer|container)\b/i.test(prelude)) {
          walk(block.innerStart, block.innerEnd, context ? `${context} › ${prelude}` : prelude);
        } else if (!prelude.startsWith('@')) {
          const declarations = scanCssDeclarations(clean, block.innerStart, block.innerEnd);
          if (declarations.length) {
            rules.push({
              selector: prelude,
              declarations,
              context,
              order,
              start: preludeStart,
              openBrace: brace,
              closeBrace: block.closeBrace,
            });
            order += 1;
          }
        }
      }
      i = block.closeBrace + 1;
    }
  }

  walk(0, clean.length, null);
  return rules;
}

function specificityOf(selector) {
  const ids = (selector.match(/#[\w-]+/g) || []).length;
  const classes = (
    selector.match(/\.[\w-]+|\[[^\]]+\]|:(?!:)[\w-]+(?:\([^)]*\))?/g) || []
  ).length;
  const elements = (
    selector
      .replace(/#[\w-]+|\.[\w-]+|\[[^\]]+\]|::?[\w-]+(?:\([^)]*\))?/g, ' ')
      .match(/\b[a-zA-Z][\w-]*\b/g) || []
  ).length;
  return ids * 10000 + classes * 100 + elements;
}

function mediaContextsMatch(context, win) {
  if (!context) return true;
  return context.split(' › ').every((part) => {
    const match = part.match(/^@media\s+(.+)$/i);
    if (!match) return true;
    try {
      return win.matchMedia(match[1]).matches;
    } catch {
      return true;
    }
  });
}

function getMatchedRules(el) {
  const allRules = parseCssRules(state.files['style.css']?.content ?? '');
  const matched = [];
  const win = el.ownerDocument.defaultView;
  const statePseudo =
    /:(hover|focus|active|visited|focus-visible|focus-within|target|checked|disabled|placeholder-shown|selection|before|after)\b/i;

  for (const rule of allRules) {
    if (!mediaContextsMatch(rule.context, win)) continue;
    let best = 0;
    let applies = false;
    for (const part of rule.selector.split(',')) {
      const selector = part.trim();
      if (!selector || selector === '*') continue;
      if (selector.includes('::') || statePseudo.test(selector)) continue;
      try {
        if (el.matches(selector)) {
          applies = true;
          best = Math.max(best, specificityOf(selector));
        }
      } catch {
        /* Invalid selector while the user is typing — skip it. */
      }
    }
    if (applies) matched.push({ ...rule, specificity: best });
  }

  matched.sort((a, b) => b.specificity - a.specificity || b.order - a.order);
  return matched;
}

/* ----- Basic style rows and CSS editing ----- */

function findLastDeclaration(rule, prop) {
  const lower = prop.toLowerCase();
  for (let i = rule.declarations.length - 1; i >= 0; i -= 1) {
    if (rule.declarations[i].prop.toLowerCase() === lower) return rule.declarations[i];
  }
  return null;
}

function computedStyleValue(computed, prop) {
  switch (prop) {
    case 'color':
      return rgbToHex(computed.color);
    case 'background': {
      if (computed.backgroundImage && computed.backgroundImage !== 'none') return computed.backgroundImage;
      const color = computed.backgroundColor;
      if (!color || color === 'transparent' || /^rgba\([^)]*,\s*0\)$/.test(color)) return 'transparent';
      return rgbToHex(color);
    }
    case 'font-family':
      return computed.fontFamily;
    case 'font-size':
      return computed.fontSize;
    case 'font-weight':
      return computed.fontWeight;
    case 'line-height':
      return computed.lineHeight;
    case 'letter-spacing':
      return computed.letterSpacing;
    case 'text-align':
      return computed.textAlign;
    case 'margin':
      return computed.margin;
    case 'padding':
      return computed.padding;
    case 'border': {
      if (!computed.borderStyle || computed.borderStyle === 'none' || computed.borderWidth === '0px') return 'none';
      return `${computed.borderWidth} ${computed.borderStyle} ${rgbToHex(computed.borderColor)}`;
    }
    case 'display':
      return computed.display;
    case 'width':
      return computed.width;
    case 'height':
      return computed.height;
    default:
      return computed.getPropertyValue(prop) || '';
  }
}

function buildBasicStyleRows(el, matched, computed) {
  return BASIC_STYLE_PROPS.map((prop) => {
    for (const rule of matched) {
      const decl = findLastDeclaration(rule, prop);
      if (decl) return { prop, value: decl.value, rule, declared: true };
    }
    return { prop, value: computedStyleValue(computed, prop), rule: null, declared: false };
  });
}

function buildRuleSelectorForElement(el) {
  if (el.id) return `#${el.id}`;
  const classes = Array.from(el.classList);
  if (classes.length) return classes.map((name) => `.${name}`).join('');
  return el.tagName.toLowerCase();
}

function leadingWhitespaceAt(text, pos) {
  const lineStart = text.lastIndexOf('\n', Math.max(0, pos - 1)) + 1;
  return text.slice(lineStart, pos).match(/^[ \t]*/)?.[0] || '';
}

function buildAddDeclarationChange(cssText, rule, prop, value) {
  const ruleIndent = leadingWhitespaceAt(cssText, rule.start);
  const lastDecl = rule.declarations[rule.declarations.length - 1];
  const declIndent = lastDecl ? leadingWhitespaceAt(cssText, lastDecl.propStart) : `${ruleIndent}  `;
  const closeLineStart = cssText.lastIndexOf('\n', Math.max(0, rule.closeBrace - 1)) + 1;
  const closePrefix = cssText.slice(closeLineStart, rule.closeBrace);

  if (closeLineStart > rule.openBrace && /^[ \t]*$/.test(closePrefix)) {
    return { from: closeLineStart, to: closeLineStart, insert: `${declIndent}${prop}: ${value};\n` };
  }
  const pad = cssText[rule.closeBrace - 1] === ' ' ? '' : ' ';
  return { from: rule.closeBrace, to: rule.closeBrace, insert: `${pad}${prop}: ${value};` };
}

function buildRemoveDeclarationChange(cssText, decl) {
  const lineStart = cssText.lastIndexOf('\n', Math.max(0, decl.propStart - 1)) + 1;
  let lineEnd = cssText.indexOf('\n', decl.semiEnd);
  const before = cssText.slice(lineStart, decl.propStart).trim();
  const after = cssText.slice(decl.semiEnd, lineEnd === -1 ? cssText.length : lineEnd).trim();
  if (!before && !after && lineStart > 0) {
    return { from: lineStart, to: lineEnd === -1 ? cssText.length : lineEnd + 1, insert: '' };
  }
  return { from: decl.propStart, to: decl.semiEnd, insert: '' };
}

function applyStylesheetToPreview() {
  const doc = refs.frame.contentDocument;
  if (!doc) return;
  const styleEl = doc.querySelector('style[data-ch1-preview-style]');
  if (!styleEl) {
    updatePreview({ preserveScroll: true });
    return;
  }
  styleEl.textContent = (state.files['style.css']?.content ?? '').replace(/<\/style/gi, '<\\/style');
}

function updateCssFromInput(prop, rawValue) {
  const el = getSelectedElement();
  if (!el) return;
  if (!state.files['style.css']) createFileRecord('style.css', '', { open: false });
  const cssText = state.files['style.css']?.content ?? '';
  const matched = getMatchedRules(el);
  const value = rawValue.trim().replace(/;+\s*$/, '').trim();
  const declaringRule = matched.find((rule) => findLastDeclaration(rule, prop));
  let change = null;

  if (!value) {
    if (!declaringRule) return;
    const decl = findLastDeclaration(declaringRule, prop);
    change = buildRemoveDeclarationChange(cssText, decl);
  } else if (declaringRule) {
    const decl = findLastDeclaration(declaringRule, prop);
    if (decl.value === value) return;
    change = { from: decl.valueStart, to: decl.valueEnd, insert: value };
  } else {
    const primary = matched.find((rule) => !rule.context);
    if (primary) {
      change = buildAddDeclarationChange(cssText, primary, prop, value);
    } else {
      const selector = buildRuleSelectorForElement(el);
      const sep = cssText.endsWith('\n\n') ? '' : cssText.endsWith('\n') ? '\n' : '\n\n';
      change = {
        from: cssText.length,
        to: cssText.length,
        insert: `${sep}${selector} {\n  ${prop}: ${value};\n}\n`,
      };
    }
  }

  if (!change) return;
  applySourceChange('style.css', change, { reveal: true });
  applyStylesheetToPreview();
}

/* ----- Properties strip ----- */

const ELEMENT_NAMES = {
  a: 'Link',
  article: 'Article',
  aside: 'Aside',
  body: 'Document body',
  button: 'Button',
  div: 'Container',
  dl: 'Definition list',
  dd: 'Description',
  dt: 'Term',
  em: 'Emphasis',
  footer: 'Footer',
  form: 'Form',
  h1: 'Heading 1',
  h2: 'Heading 2',
  h3: 'Heading 3',
  h4: 'Heading 4',
  h5: 'Heading 5',
  h6: 'Heading 6',
  header: 'Header',
  hr: 'Divider',
  html: 'Document root',
  img: 'Image',
  input: 'Input',
  label: 'Label',
  li: 'List item',
  main: 'Main content',
  nav: 'Navigation',
  ol: 'Ordered list',
  p: 'Paragraph',
  section: 'Section',
  select: 'Select',
  small: 'Small text',
  span: 'Text span',
  strong: 'Strong text',
  svg: 'Graphic',
  table: 'Table',
  textarea: 'Text area',
  ul: 'Bullet list',
};

function rgbToHex(color) {
  if (!color) return '#000000';
  if (color.startsWith('#')) return color;
  const parts = color.match(/[\d.]+/g);
  if (!parts || parts.length < 3) return color;
  const [r, g, b] = parts.slice(0, 3).map((value) => clamp(Math.round(Number(value)), 0, 255));
  return `#${[r, g, b].map((value) => value.toString(16).padStart(2, '0')).join('')}`;
}

function renderPropertiesEmpty() {
  refs.propsTagLabel.textContent = '—';
  refs.propsBody.innerHTML = `<div class="props-empty">${escapeHtml(t('props.loading'))}</div>`;
  refs.copySelector.disabled = true;
  refs.duplicateElement.disabled = true;
  refs.deleteElement.disabled = true;
}

function canEditElementText(el) {
  if (VOID_TAGS.has(el.tagName) || NO_TEXT_EDIT_TAGS.has(el.tagName)) return false;
  for (const child of el.children) {
    if (child.hasAttribute('data-ch1-internal')) continue;
    if (!INLINE_TEXT_TAGS.has(child.tagName)) return false;
  }
  return true;
}

function buildPropInput(field) {
  const id = `prop-${field.key}`;
  return `
    <div class="prop-field field-${field.key}">
      <label class="prop-label" for="${id}">${field.label}</label>
      <input class="prop-input" id="${id}" data-prop="${field.key}" type="text" spellcheck="false" autocomplete="off" autocapitalize="off" value="${escapeHtml(field.value)}" placeholder="${escapeHtml(field.placeholder || '')}"${field.title ? ` title="${escapeHtml(field.title)}"` : ''}>
    </div>`;
}

function renderProperties(el) {
  if (!el || el.nodeType !== 1) return;
  // Layout values only make sense while the preview pane is visible.
  if (!refs.previewPane.offsetParent) return;

  const canMutate = !['HTML', 'HEAD', 'BODY'].includes(el.tagName);
  refs.duplicateElement.disabled = !canMutate;
  refs.deleteElement.disabled = !canMutate;

  const tag = el.tagName.toLowerCase();
  const selector = buildCssSelector(el);
  const friendly = ELEMENT_NAMES[tag] ? t(`element.${tag}`) : t('props.elementFallback', { tag });
  const fields = [
    { key: 'id', label: t('props.id'), value: el.getAttribute('id') || '', placeholder: t('props.none') },
    { key: 'class', label: t('props.class'), value: Array.from(el.classList).join(' '), placeholder: t('props.none') },
  ];

  if (canEditElementText(el)) {
    fields.push({
      key: 'text',
      label: t('props.text'),
      value: normalizeText(el.textContent || ''),
      placeholder: t('props.textPlaceholder'),
      title: el.children.length ? t('props.textTitleInline') : t('props.textTitle'),
    });
  }
  if (tag === 'a') {
    fields.push({ key: 'href', label: t('props.href'), value: el.getAttribute('href') || '', placeholder: t('props.hrefPlaceholder'), title: t('props.hrefTitle') });
  }
  if (tag === 'img') {
    fields.push({ key: 'src', label: t('props.src'), value: el.getAttribute('src') || '', placeholder: t('props.srcPlaceholder'), title: t('props.srcTitle') });
    fields.push({ key: 'alt', label: t('props.alt'), value: el.getAttribute('alt') || '', placeholder: t('props.altPlaceholder'), title: t('props.altTitle') });
  }

  refs.propsTagLabel.textContent = `<${tag}>`;
  refs.copySelector.disabled = false;
  refs.propsBody.innerHTML = `
    <div class="props-identity">
      <div class="props-element-badge">&lt;${escapeHtml(tag)}&gt;</div>
      <div class="props-identity-text">
        <span class="props-name">${escapeHtml(friendly)}</span>
        <span class="props-selector" title="${escapeHtml(selector)}">${escapeHtml(selector)}</span>
      </div>
    </div>${fields.map(buildPropInput).join('')}`;
}

function refreshSelectedProperties() {
  if (!state.previewReady) return;
  if (!refs.previewPane.offsetParent) return;
  if (refs.propsBody.contains(document.activeElement)) return;
  const el = getSelectedElement();
  if (el) renderProperties(el);
}

function refreshSelectedInspector() {
  if (!state.previewReady || !refs.previewPane.offsetParent) return;
  const el = getSelectedElement();
  if (!el) return;
  if (!refs.propsBody.contains(document.activeElement)) renderProperties(el);
  if (!refs.cssRules.contains(document.activeElement)) renderCssRules(el);
}

/* ----- Writing inspector changes back to the source files ----- */

function applySourceChange(fileId, change, { reveal = false } = {}) {
  if (!change) return;
  const active = Boolean(view) && state.activeFile === fileId;
  applyingFromInspector = true;
  try {
    if (active) {
      const spec = { changes: change };
      if (reveal) {
        spec.selection = { anchor: change.from + change.insert.length };
        spec.scrollIntoView = true;
      }
      view.dispatch(spec);
      editorStates[fileId] = view.state;
      state.files[fileId].content = view.state.doc.toString();
    } else {
      const spec = { changes: change };
      if (reveal) spec.selection = { anchor: change.from + change.insert.length };
      editorStates[fileId] = editorStates[fileId].update(spec).state;
      state.files[fileId].content = editorStates[fileId].doc.toString();
      refreshFileChrome();
    }
  } finally {
    applyingFromInspector = false;
  }
  scheduleAutosave();
}

function notifySourceMismatch(fileId = getPreviewFileId()) {
  const now = Date.now();
  if (now - sourceMismatchAt < 1500) return;
  sourceMismatchAt = now;
  toast(t('toast.sourceMismatch', { fileId }), 'warn', 'TriangleAlert');
}

function findSourceElement(path, fileId = getPreviewFileId()) {
  if (!Array.isArray(path)) return null;
  const file = state.files[fileId];
  if (!file) return null;
  const source = file.content;
  const tree = htmlParser.parse(source);
  let node = null;
  for (let child = tree.topNode.firstChild; child; child = child.nextSibling) {
    if (child.name === 'Element') {
      node = child;
      break;
    }
  }
  if (!node) return null;
  for (const index of path) {
    const children = [];
    for (let child = node.firstChild; child; child = child.nextSibling) {
      if (child.name === 'Element') children.push(child);
    }
    node = children[index];
    if (!node) return null;
  }
  return node;
}

function findDescendantNode(node, name) {
  if (!node) return null;
  if (node.name === name) return node;
  for (let child = node.firstChild; child; child = child.nextSibling) {
    const found = findDescendantNode(child, name);
    if (found) return found;
  }
  return null;
}

function getSourceOpenTag(elementNode) {
  for (let child = elementNode.firstChild; child; child = child.nextSibling) {
    if (child.name === 'OpenTag' || child.name === 'SelfClosingTag') return child;
  }
  return null;
}

function buildAttributeSourceChange(source, elementNode, attrName, value, { keepEmpty = false } = {}) {
  const openNode = getSourceOpenTag(elementNode);
  if (!openNode) return null;
  const tagNode = findDescendantNode(openNode, 'TagName');
  if (!tagNode) return null;
  const tagName = source.slice(tagNode.from, tagNode.to);
  const rawOpen = source.slice(openNode.from, openNode.to);
  const attrs = [];

  for (let child = openNode.firstChild; child; child = child.nextSibling) {
    if (child.name !== 'Attribute') continue;
    const nameNode = findDescendantNode(child, 'AttributeName');
    if (!nameNode) continue;
    attrs.push({ name: source.slice(nameNode.from, nameNode.to), raw: source.slice(child.from, child.to), value: '', touched: false });
  }

  const target = attrName.toLowerCase();
  let found = false;
  for (const attr of attrs) {
    if (attr.name.toLowerCase() === target) {
      attr.name = attrName;
      attr.value = value;
      attr.touched = true;
      found = true;
    }
  }
  if (!found) {
    if (value === '' && !keepEmpty) return null;
    attrs.push({ name: attrName, value, raw: '', touched: true });
  }

  const kept = attrs.filter((attr) => !(attr.touched && attr.value === '' && !keepEmpty));
  const selfClosing = /\/>\s*$/.test(rawOpen);
  const openText = `<${tagName}${kept
    .map((attr) => (attr.touched ? ` ${attr.name}="${escapeHtml(attr.value)}"` : ` ${attr.raw}`))
    .join('')}${selfClosing ? ' />' : '>'}`;
  if (openText === rawOpen) return null;
  return { from: openNode.from, to: openNode.to, insert: openText };
}

function buildTextSourceChange(source, elementNode, value) {
  const openNode = getSourceOpenTag(elementNode);
  if (!openNode || openNode.name === 'SelfClosingTag') return null;
  let closeNode = null;
  for (let child = elementNode.lastChild; child; child = child.previousSibling) {
    if (child.name === 'CloseTag') {
      closeNode = child;
      break;
    }
  }
  if (!closeNode) return null;
  return { from: openNode.to, to: closeNode.from, insert: escapeText(value) };
}

function buildPropertySourceChange(field, value, el, fileId = getPreviewFileId()) {
  const file = state.files[fileId];
  if (!file) return { ok: false, change: null };
  const source = file.content;
  const node = findSourceElement(state.selectedPath, fileId);
  if (!node) return { ok: false, change: null };
  const openNode = getSourceOpenTag(node);
  const tagNode = openNode ? findDescendantNode(openNode, 'TagName') : null;
  const sourceTag = tagNode ? source.slice(tagNode.from, tagNode.to).toLowerCase() : '';
  if (sourceTag !== el.tagName.toLowerCase()) return { ok: false, change: null };
  if (field === 'text') return { ok: true, change: buildTextSourceChange(source, node, value) };
  return {
    ok: true,
    change: buildAttributeSourceChange(source, node, field, value, { keepEmpty: field === 'alt' }),
  };
}

function mutateElementDom(el, field, value) {
  if (field === 'text') {
    el.textContent = value;
    return;
  }
  if (field === 'alt') {
    el.setAttribute('alt', value);
    return;
  }
  if (value === '') {
    el.removeAttribute(field);
    return;
  }
  el.setAttribute(field, value);
}

function refreshAfterPropertyEdit(el) {
  renderDomTree();
  const selector = buildCssSelector(el);
  const selectorEl = refs.propsBody.querySelector('.props-selector');
  if (selectorEl) {
    selectorEl.textContent = selector;
    selectorEl.title = selector;
  }
  renderCssRules(el);
  renderStatusPath(el);
}

function handlePropertyInput(event) {
  const input = event.target.closest && event.target.closest('.prop-input');
  if (!input || !refs.propsBody.contains(input)) return;
  const el = getSelectedElement();
  if (!el) return;
  const field = input.dataset.prop;
  const value = input.value;
  const fileId = getPreviewFileId();
  const result = buildPropertySourceChange(field, value, el, fileId);
  if (!result.ok) {
    notifySourceMismatch(fileId);
    return;
  }
  mutateElementDom(el, field, value);
  if (result.change) applySourceChange(fileId, result.change, { reveal: true });
  refreshAfterPropertyEdit(el);
}

function handleCssInput(event) {
  const input = event.target.closest && event.target.closest('.css-input');
  if (!input || !refs.cssRules.contains(input)) return;
  updateCssFromInput(input.dataset.prop, input.value);
}

function renderStatusPath(el) {
  const chain = [];
  let current = el;
  while (current && current.nodeType === 1) {
    chain.unshift(current);
    if (current.tagName === 'BODY') break;
    current = current.parentElement;
  }
  let visible = chain;
  if (visible[0] && visible[0].tagName === 'HTML') visible = visible.slice(1);
  if (!visible.length) visible = [el.ownerDocument.documentElement];

  refs.statusPath.innerHTML = visible
    .map((node, index) => {
      const label = shortCrumbLabel(node);
      const path = getElementPath(node).join('.');
      const separator = index > 0 ? '<span class="crumb-sep" aria-hidden="true">&gt;</span>' : '';
      return `${separator}<button class="crumb" type="button" data-path="${path}" title="${escapeHtml(buildCssSelector(node))}">${escapeHtml(label)}</button>`;
    })
    .join('');
}

function shortCrumbLabel(node) {
  const tag = node.tagName.toLowerCase();
  const id = node.id ? `#${node.id}` : '';
  const className = node.classList.length ? `.${node.classList[0]}` : '';
  return `${tag}${id}${className}`;
}

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* Fall through to the legacy path. */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

async function handleCopySelector() {
  const el = getSelectedElement();
  if (!el) return;
  const selector = buildCssSelector(el);
  const ok = await copyText(selector);
  if (ok) toast(t('toast.copied', { selector }), 'success', 'Copy');
  else toast(t('toast.copyFailed'), 'warn', 'TriangleAlert');
}

/* ==================================================================
   Find & Replace in the active file
================================================================== */

function setFindStatus(message, kind = '') {
  refs.findStatus.textContent = message;
  refs.findStatus.classList.toggle('is-warn', kind === 'warn');
  refs.findStatus.classList.toggle('is-ok', kind === 'ok');
}

function resetFindHighlight() {
  findMatch = null;
  if (!view) return;
  view.dispatch({ effects: setFindHighlight.of(null) });
  editorStates[state.activeFile] = view.state;
}

function getFindMatches(query, matchCase) {
  if (!view || !query) return [];
  const docText = view.state.doc.toString();
  const haystack = matchCase ? docText : docText.toLowerCase();
  const needle = matchCase ? query : query.toLowerCase();
  const matches = [];
  let index = 0;
  while (index <= haystack.length - needle.length) {
    const found = haystack.indexOf(needle, index);
    if (found === -1) break;
    matches.push({ from: found, to: found + needle.length });
    index = found + Math.max(1, needle.length);
  }
  return matches;
}

function selectFindMatch(match, query, matchCase, matches) {
  if (!view) return;
  view.dispatch({
    selection: { anchor: match.from, head: match.to },
    effects: setFindHighlight.of({ from: match.from, to: match.to }),
    scrollIntoView: true,
  });
  editorStates[state.activeFile] = view.state;
  findMatch = { from: match.from, to: match.to, query, matchCase };
  const index = matches.findIndex((item) => item.from === match.from && item.to === match.to);
  setFindStatus(t('find.matchOf', { index: index + 1, total: matches.length }), 'ok');
}

function findNextInDialog() {
  if (!view) return;
  const query = refs.findQuery.value;
  if (!query) {
    resetFindHighlight();
    setFindStatus(t('find.typeWord'), 'warn');
    refs.findQuery.focus();
    return;
  }
  const matchCase = refs.findMatchCase.checked;
  const matches = getFindMatches(query, matchCase);
  if (!matches.length) {
    resetFindHighlight();
    setFindStatus(t('find.noMatches', { query }), 'warn');
    return;
  }
  const sel = view.state.selection.main;
  const continuing =
    findMatch &&
    findMatch.query === query &&
    findMatch.matchCase === matchCase &&
    sel.from === findMatch.from &&
    sel.to === findMatch.to;
  const start = continuing ? sel.to : sel.from;
  let next = matches.find((item) => item.from >= start);
  if (!next) next = matches[0];
  selectFindMatch(next, query, matchCase, matches);
}

function replaceCurrentInDialog() {
  if (!view) return;
  const query = refs.findQuery.value;
  if (!query) {
    setFindStatus(t('find.typeWord'), 'warn');
    refs.findQuery.focus();
    return;
  }
  const matchCase = refs.findMatchCase.checked;
  const docText = view.state.doc.toString();
  const sel = view.state.selection.main;
  const selectedText = sel.to <= docText.length ? docText.slice(sel.from, sel.to) : '';
  const currentIsMatch =
    findMatch &&
    findMatch.query === query &&
    findMatch.matchCase === matchCase &&
    sel.from === findMatch.from &&
    sel.to === findMatch.to &&
    (matchCase ? selectedText === query : selectedText.toLowerCase() === query.toLowerCase());

  if (!currentIsMatch) {
    findNextInDialog();
    return;
  }

  const replacement = refs.findReplaceQuery.value;
  const matchFrom = findMatch.from;
  const afterReplacePos = matchFrom + replacement.length;
  view.dispatch({
    changes: { from: findMatch.from, to: findMatch.to, insert: replacement },
    selection: { anchor: afterReplacePos },
    userEvent: 'input.replace',
  });
  view.dispatch({ effects: setFindHighlight.of(null) });
  editorStates[state.activeFile] = view.state;
  findMatch = null;

  const matches = getFindMatches(query, matchCase);
  if (!matches.length) {
    setFindStatus(t('find.replacedOneEnd'), 'ok');
    return;
  }
  let next = matches.find((item) => item.from >= afterReplacePos);
  if (!next) next = matches[0];
  selectFindMatch(next, query, matchCase, matches);
  const index = matches.findIndex((item) => item.from === next.from && item.to === next.to);
  setFindStatus(t('find.replacedOneNext', { index: index + 1, total: matches.length }), 'ok');
}

function replaceAllInDialog() {
  if (!view) return;
  const query = refs.findQuery.value;
  if (!query) {
    setFindStatus(t('find.typeWord'), 'warn');
    refs.findQuery.focus();
    return;
  }
  const matchCase = refs.findMatchCase.checked;
  const matches = getFindMatches(query, matchCase);
  if (!matches.length) {
    resetFindHighlight();
    setFindStatus(t('find.noMatches', { query }), 'warn');
    return;
  }
  const replacement = refs.findReplaceQuery.value;
  view.dispatch({
    changes: matches.map((item) => ({ from: item.from, to: item.to, insert: replacement })),
    userEvent: 'input.replace',
  });
  view.dispatch({ effects: setFindHighlight.of(null) });
  editorStates[state.activeFile] = view.state;
  findMatch = null;
  setFindStatus(
    t(matches.length === 1 ? 'find.replacedAllOne' : 'find.replacedAllMany', { count: matches.length }),
    'ok',
  );
}

function openFindDialog() {
  if (!view) return;
  if (refs.findDialog.open) {
    refs.findQuery.focus();
    refs.findQuery.select();
    return;
  }
  const sel = view.state.selection.main;
  const selectedText = sel.from !== sel.to ? view.state.sliceDoc(sel.from, sel.to) : '';
  if (selectedText && !selectedText.includes('\n') && selectedText.length <= 60) {
    refs.findQuery.value = selectedText;
  }
  resetFindHighlight();
  refs.findFileName.textContent = state.activeFile;
  setFindStatus(t(refs.findQuery.value ? 'find.pressNext' : 'find.typeWord'));
  openModal(refs.findDialog);
  requestAnimationFrame(() => {
    refs.findQuery.focus();
    refs.findQuery.select();
  });
}

function closeFindDialog() {
  closeModal(refs.findDialog);
}

/* ==================================================================
   View controls: mode, panels, splitter, theme
================================================================== */

function updateMenuStates() {
  document.querySelectorAll('.menu-item[data-action="set-mode"]').forEach((item) => {
    const checked = item.dataset.mode === state.mode;
    item.classList.toggle('is-checked', checked);
    item.setAttribute('aria-checked', String(checked));
  });
  document.querySelectorAll('.menu-item[data-action="toggle-panels"]').forEach((item) => {
    const checked = !state.sidebarCollapsed;
    item.classList.toggle('is-checked', checked);
    item.setAttribute('aria-checked', String(checked));
  });

  const htmlInactive = !isHtmlFileId(state.activeFile);
  document.querySelectorAll('[data-requires-html]').forEach((item) => {
    item.classList.toggle('disabled', htmlInactive);
    item.setAttribute('aria-disabled', String(htmlInactive));
  });
}

function setMode(mode) {
  if (!MODES.includes(mode)) return;
  state.mode = mode;
  refs.workspace.dataset.mode = mode;
  refs.modeButtons.forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  updateMenuStates();
  requestAnimationFrame(() => {
    if (view) view.requestMeasure();
    refreshSelectedInspector();
  });
}

function updatePanelToggle() {
  refs.panelToggle.setAttribute('aria-pressed', String(!state.sidebarCollapsed));
}

function setSidebarCollapsed(collapsed) {
  state.sidebarCollapsed = Boolean(collapsed);
  refs.workspace.classList.toggle('panels-collapsed', state.sidebarCollapsed);
  updatePanelToggle();
  updateMenuStates();
  requestAnimationFrame(() => {
    if (view) view.requestMeasure();
    if (!state.sidebarCollapsed && state.previewReady) renderDomTree({ scrollToSelected: true });
    refreshSelectedInspector();
  });
}

function manualTogglePanels() {
  autoCollapsedPanels = false;
  setSidebarCollapsed(!state.sidebarCollapsed);
}

function updateThemeButton() {
  const label = t(isLightTheme(state.theme) ? 'theme.toDark' : 'theme.toLight');
  refs.themeToggle.setAttribute('aria-label', label);
  refs.themeToggle.title = label;
}

function updateLanguageSwitch() {
  refs.langButtons.forEach((button) => {
    const active = button.dataset.lang === state.language;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function applyLanguage(lang, { persist = true } = {}) {
  state.language = setLanguage(lang, { persist });
  document.documentElement.lang = state.language;
  applyStaticI18n(document);
  updateEditorLanguage();
  if (view) forceLinting(view);
  updateLanguageSwitch();
  updateThemeButton();
  setPreviewTitle();
  const syncing = !state.previewReady || refs.statusSync.classList.contains('is-updating');
  setPreviewSync(syncing);
  refreshFileChrome();
  updateFileStatus();
  updateSaveState();
  updateWelcomeInfo();
  renderConsole();

  if (state.previewReady) {
    renderDomTree();
    const el = getSelectedElement();
    if (el) {
      renderCssRules(el);
      renderStatusPath(el);
      if (!refs.propsBody.contains(document.activeElement)) renderProperties(el);
    }
  } else {
    renderPropertiesEmpty();
  }

  if (refs.dialog.open && currentInfoKind) openInfoDialog(currentInfoKind);
  if (refs.settingsDialog.open) renderSettingsDialog();
  if (refs.updateDialog && refs.updateDialog.open) renderUpdateDialog();
  if (refs.bookDialog && refs.bookDialog.open) {
    renderBookTabs();
    renderBookList();
  }
}

function applyTheme(theme, { persist = true } = {}) {
  state.theme = normalizeTheme(theme);
  const root = document.documentElement;
  root.dataset.theme = state.theme;
  root.dataset.themeType = isLightTheme(state.theme) ? 'light' : 'dark';
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, state.theme);
    } catch {
      /* The theme still applies in this tab. */
    }
  }
  updateThemeButton();
  updateEditorTheme();
  if (refs.settingsDialog && refs.settingsDialog.open) renderSettingsDialog();
}

function setSplit(percent) {
  state.split = clamp(Math.round(Number(percent) || 50), 20, 80);
  refs.stageBody.style.setProperty('--split', String(state.split));
  refs.splitter.setAttribute('aria-valuenow', String(state.split));
}

function initSplitter() {
  refs.splitter.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    const bodyRect = refs.stageBody.getBoundingClientRect();
    if (!bodyRect.width) return;

    refs.splitter.classList.add('is-dragging');
    document.body.classList.add('is-resizing');

    const onMove = (moveEvent) => {
      const percent = ((moveEvent.clientX - bodyRect.left) / bodyRect.width) * 100;
      setSplit(percent);
    };

    const onEnd = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onEnd);
      window.removeEventListener('pointercancel', onEnd);
      refs.splitter.classList.remove('is-dragging');
      document.body.classList.remove('is-resizing');
      requestAnimationFrame(() => {
        if (view) view.requestMeasure();
        refreshSelectedInspector();
      });
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);
  });

  refs.splitter.addEventListener('dblclick', () => {
    setSplit(50);
    requestAnimationFrame(() => {
      if (view) view.requestMeasure();
      refreshSelectedInspector();
    });
  });

  refs.splitter.addEventListener('keydown', (event) => {
    const steps = { ArrowLeft: -2, ArrowRight: 2, Home: -100, End: 100 };
    if (!(event.key in steps)) return;
    event.preventDefault();
    setSplit(state.split + steps[event.key]);
    requestAnimationFrame(() => {
      if (view) view.requestMeasure();
      refreshSelectedInspector();
    });
  });
}

function resetView() {
  autoCollapsedPanels = false;
  setSidebarCollapsed(false);
  setMode('split');
  setSplit(50);
  toast(t('toast.viewReset'), 'info', 'RotateCcw');
}

/* ==================================================================
   Menus and actions
================================================================== */

function bindMenus() {
  const menuEls = Array.from(document.querySelectorAll('.menu'));
  let openMenu = null;

  function closeMenus() {
    menuEls.forEach((menu) => {
      menu.classList.remove('open');
      menu.querySelector('.menu-trigger')?.setAttribute('aria-expanded', 'false');
    });
    openMenu = null;
  }

  function openMenuFor(menu) {
    closeMenus();
    menu.classList.add('open');
    menu.querySelector('.menu-trigger')?.setAttribute('aria-expanded', 'true');
    openMenu = menu;
    updateMenuStates();
  }

  menuEls.forEach((menu) => {
    const trigger = menu.querySelector('.menu-trigger');
    trigger?.addEventListener('click', (event) => {
      event.stopPropagation();
      if (menu.classList.contains('open')) closeMenus();
      else openMenuFor(menu);
    });

    menu.addEventListener('mouseenter', () => {
      if (openMenu && openMenu !== menu) openMenuFor(menu);
    });

    menu.addEventListener('mouseleave', () => {
      if (openMenu === menu) closeMenus();
    });

    menu.querySelectorAll('.menu-item').forEach((item) => {
      item.addEventListener('click', () => {
        if (item.classList.contains('disabled')) return;
        closeMenus();
        handleAction(item.dataset.action, item);
      });
    });
  });

  document.addEventListener('pointerdown', (event) => {
    if (!event.target.closest('.menu')) closeMenus();
  });

  refs.menubar.addEventListener('keydown', (event) => {
    const menu = event.target.closest('.menu');
    if (!menu) return;
    const trigger = menu.querySelector('.menu-trigger');

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!menu.classList.contains('open')) openMenuFor(menu);
      const items = Array.from(menu.querySelectorAll('.menu-item:not(.disabled)'));
      if (!items.length) return;
      items[event.key === 'ArrowDown' ? 0 : items.length - 1].focus();
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      if (!menu.classList.contains('open')) return;
      event.preventDefault();
      const index = menuEls.indexOf(menu);
      const next = menuEls[(index + (event.key === 'ArrowRight' ? 1 : -1) + menuEls.length) % menuEls.length];
      openMenuFor(next);
      next.querySelector('.menu-trigger')?.focus();
    } else if (event.key === 'Escape') {
      closeMenus();
      trigger?.focus();
    }
  });
}

const CONTAINER_TAGS = new Set([
  'body', 'main', 'section', 'article', 'aside', 'header', 'footer', 'nav', 'div', 'li', 'td', 'th', 'blockquote',
  'figure', 'figcaption', 'form', 'address', 'details', 'dialog', 'fieldset',
]);

function canInsertInsideElement(el, blockKey) {
  const tag = el.tagName.toLowerCase();
  if (tag === 'p') return ['link', 'button', 'image'].includes(blockKey);
  if (tag === 'a') return blockKey === 'image';
  if (!CONTAINER_TAGS.has(tag)) return false;
  if (tag === 'form' && blockKey === 'form') return false;
  return true;
}

function getSourceCloseTag(elementNode) {
  for (let child = elementNode.lastChild; child; child = child.previousSibling) {
    if (child.name === 'CloseTag') return child;
  }
  return null;
}

function indentBlockLines(text, indent) {
  return String(text)
    .replace(/^\n+|\n+$/g, '')
    .split('\n')
    .map((line) => (line.trim() === '' ? '' : indent + line))
    .join('\n');
}

function findSourcePathAtOffset(source, offset) {
  const tree = htmlParser.parse(source);
  let node = null;
  for (let child = tree.topNode.firstChild; child; child = child.nextSibling) {
    if (child.name === 'Element') {
      node = child;
      break;
    }
  }
  if (!node) return null;
  const path = [];
  while (node) {
    const children = [];
    for (let child = node.firstChild; child; child = child.nextSibling) {
      if (child.name === 'Element') children.push(child);
    }
    const index = children.findIndex((child) => child.from <= offset && offset < child.to);
    if (index === -1) break;
    path.push(index);
    node = children[index];
  }
  return path;
}

function appendCssRuleOnce(key, css) {
  const file = state.files['style.css'];
  if (!file) {
    createFileRecord('style.css', css, { open: false });
    return;
  }
  if (file.content.includes(key)) return;
  const sep = file.content === '' ? '' : file.content.endsWith('\n\n') ? '' : file.content.endsWith('\n') ? '\n' : '\n\n';
  applySourceChange('style.css', { from: file.content.length, to: file.content.length, insert: `${sep}${css.trim()}\n` }, { reveal: false });
}

function insertBlock(kind) {
  const block = INSERT_BLOCKS[kind];
  if (!block || !view) return;
  if (!isHtmlFileId(state.activeFile)) {
    toast(t('toast.htmlOnly'), 'warn', 'TriangleAlert');
    return;
  }

  const fileId = state.activeFile;
  const previewMatches = getPreviewFileId() === fileId;
  if (!previewMatches) {
    state.previewFile = fileId;
    state.selectedPath = null;
  }

  const source = state.files[fileId].content;
  const el = previewMatches ? getSelectedElement() : null;
  let sourceNode = null;
  if (el && state.selectedPath) {
    const candidate = findSourceElement(state.selectedPath, fileId);
    if (candidate) {
      const openNode = getSourceOpenTag(candidate);
      const tagNode = openNode ? findDescendantNode(openNode, 'TagName') : null;
      const sourceTag = tagNode ? source.slice(tagNode.from, tagNode.to).toLowerCase() : '';
      if (sourceTag === el.tagName.toLowerCase()) sourceNode = candidate;
    }
  }

  let placement = 'body';
  if (sourceNode && el) {
    const hasCloseTag = Boolean(getSourceCloseTag(sourceNode));
    placement = hasCloseTag && canInsertInsideElement(el, kind) ? 'inside' : 'after';
  }

  let change = null;
  let rootOffset = 0;

  if (placement === 'inside') {
    const openNode = getSourceOpenTag(sourceNode);
    const closeNode = getSourceCloseTag(sourceNode);
    const parentIndent = leadingWhitespaceAt(source, sourceNode.from);
    const innerIndent = `${parentIndent}  `;
    const snippet = indentBlockLines(block.html, innerIndent);
    const closeLineStart = source.lastIndexOf('\n', Math.max(0, closeNode.from - 1)) + 1;
    const ownLine = source.slice(closeLineStart, closeNode.from).trim() === '';
    let at;
    let insert;
    if (ownLine) {
      at = closeLineStart;
      const before = source.slice(openNode.to, closeLineStart);
      const leading = before.trim() !== '' && !/\n[ \t]*\n[ \t]*$/.test(before) ? '\n' : '';
      insert = `${leading}${snippet}\n`;
    } else {
      at = closeNode.from;
      insert = `\n${snippet}\n${parentIndent}`;
    }
    change = { from: at, to: at, insert };
    rootOffset = at + insert.indexOf('<');
  } else if (placement === 'after') {
    const lineEnd = source.indexOf('\n', sourceNode.to);
    const lineEndOrEof = lineEnd === -1 ? source.length : lineEnd;
    const trailingOnLine = source.slice(sourceNode.to, lineEndOrEof);
    const insertAt = trailingOnLine.trim() === '' ? sourceNode.to : lineEndOrEof;
    const indent = leadingWhitespaceAt(source, sourceNode.from);
    const snippet = indentBlockLines(block.html, indent);
    const nextLineStart = lineEnd === -1 ? source.length : lineEnd + 1;
    const nextLineEnd = nextLineStart >= source.length ? -1 : source.indexOf('\n', nextLineStart);
    const nextLineText = nextLineStart >= source.length ? '' : source.slice(nextLineStart, nextLineEnd === -1 ? source.length : nextLineEnd);
    const blankFollows = nextLineText.trim() === '';
    const insert = `${blankFollows ? '\n' : '\n\n'}${snippet}${blankFollows ? '' : '\n'}`;
    change = { from: insertAt, to: insertAt, insert };
    rootOffset = insertAt + insert.indexOf('<');
  } else {
    const bodyClose = /<\/body\s*>/i.exec(source);
    const at = bodyClose ? bodyClose.index : source.length;
    const lineStart = at > 0 ? source.lastIndexOf('\n', at - 1) + 1 : 0;
    const beforeOnLine = source.slice(lineStart, at);
    const ownLine = bodyClose && beforeOnLine.trim() === '';
    const bodyIndent = ownLine ? beforeOnLine : leadingWhitespaceAt(source, at);
    const innerIndent = `${bodyIndent}  `;
    const snippet = indentBlockLines(block.html, innerIndent);
    let atPos;
    let insert;
    if (ownLine) {
      atPos = lineStart;
      const before = source.slice(0, lineStart);
      const leading = before.trim() === '' || /\n[ \t]*\n[ \t]*$/.test(before) ? '' : '\n';
      insert = `${leading}${snippet}\n`;
    } else {
      atPos = at;
      insert = `\n${snippet}\n${bodyIndent}`;
    }
    change = { from: atPos, to: atPos, insert };
    rootOffset = atPos + insert.indexOf('<');
  }

  if (!change) {
    toast(t('toast.insertNoPlace'), 'warn', 'TriangleAlert');
    return;
  }

  applySourceChange(fileId, change, { reveal: true });
  if (block.css) appendCssRuleOnce(block.cssMarker, block.css);

  const newSource = state.files[fileId].content;
  const newPath = findSourcePathAtOffset(newSource, Math.max(0, rootOffset));
  if (newPath) state.selectedPath = newPath;
  setPreviewTitle(fileId);
  updatePreview({ preserveScroll: true });
  scheduleAutosave();
  toast(t('toast.inserted', { label: t(`block.${kind}`) }), 'success', 'CodeXml');
  view.focus({ preventScroll: true });
}

/* ----- Delete / duplicate the selected element in HTML ----- */

function getSelectedSourceContext() {
  if (!view || !state.previewReady || !state.selectedPath) return { error: 'none' };
  const el = getSelectedElement();
  if (!el) return { error: 'none' };
  const fileId = getPreviewFileId();
  const file = state.files[fileId];
  if (!file || !isHtmlFileId(fileId)) return { error: 'none' };
  const source = file.content;
  const node = findSourceElement(state.selectedPath, fileId);
  if (!node) return { error: 'mismatch', fileId };
  const openNode = getSourceOpenTag(node);
  const tagNode = openNode ? findDescendantNode(openNode, 'TagName') : null;
  const tag = tagNode ? source.slice(tagNode.from, tagNode.to).toLowerCase() : '';
  if (tag !== el.tagName.toLowerCase()) return { error: 'mismatch', fileId };
  return { el, fileId, source, node, tag, path: state.selectedPath };
}

function getSourceLineRange(source, node) {
  const lineStart = source.lastIndexOf('\n', node.from - 1) + 1;
  const lineEndIdx = source.indexOf('\n', node.to);
  const lineEnd = lineEndIdx === -1 ? source.length : lineEndIdx;
  const prefix = source.slice(lineStart, node.from);
  const suffix = source.slice(node.to, lineEnd);
  return { lineStart, lineEnd, lineEndIdx, ownLines: prefix.trim() === '' && suffix.trim() === '' };
}

function deleteSelectedElement() {
  const ctx = getSelectedSourceContext();
  if (ctx.error === 'none') {
    toast(t('toast.selectFirst'), 'info', 'Info');
    return;
  }
  if (ctx.error === 'mismatch') {
    notifySourceMismatch(ctx.fileId);
    return;
  }
  const { fileId, source, node, tag, path } = ctx;
  if (['html', 'head', 'body'].includes(tag)) {
    toast(t('toast.cannotDelete', { tag }), 'warn', 'TriangleAlert');
    return;
  }

  const range = getSourceLineRange(source, node);
  let change;
  if (range.ownLines) {
    const from = range.lineStart;
    let to = range.lineEndIdx === -1 ? source.length : range.lineEnd + 1;
    const left = source.slice(0, from);
    const right = source.slice(to);
    if (/\n$/.test(left)) {
      const blank = right.match(/^[ \t]*\n/);
      if (blank) to += blank[0].length;
    }
    change = { from, to, insert: '' };
  } else {
    change = { from: node.from, to: node.to, insert: '' };
  }
  if (change.from === change.to) return;

  state.selectedPath = path.length > 1 ? path.slice(0, -1) : [];
  applySourceChange(fileId, change, { reveal: false });
  setPreviewTitle(fileId);
  updatePreview({ preserveScroll: true });
  scheduleAutosave();
  toast(t('toast.deletedElement', { tag }), 'info', 'Trash2');
}

function readSourceAttribute(source, elementNode, attrName) {
  const openNode = getSourceOpenTag(elementNode);
  if (!openNode) return null;
  const target = attrName.toLowerCase();
  for (let child = openNode.firstChild; child; child = child.nextSibling) {
    if (child.name !== 'Attribute') continue;
    const nameNode = findDescendantNode(child, 'AttributeName');
    if (!nameNode || source.slice(nameNode.from, nameNode.to).toLowerCase() !== target) continue;
    const valueNode = findDescendantNode(child, 'AttributeValue');
    if (!valueNode) return '';
    return source.slice(valueNode.from, valueNode.to).replace(/^["']|["']$/g, '');
  }
  return null;
}

function findRootSourceElement(source) {
  const tree = htmlParser.parse(source);
  for (let child = tree.topNode.firstChild; child; child = child.nextSibling) {
    if (child.name === 'Element') return child;
  }
  return null;
}

function uniqueDuplicateId(base, source) {
  let candidate = `${base}-copy`;
  let index = 2;
  while (source.includes(`id="${candidate}"`) || source.includes(`id='${candidate}'`)) {
    candidate = `${base}-copy-${index}`;
    index += 1;
  }
  return candidate;
}

function duplicateSelectedElement() {
  const ctx = getSelectedSourceContext();
  if (ctx.error === 'none') {
    toast(t('toast.selectFirst'), 'info', 'Info');
    return;
  }
  if (ctx.error === 'mismatch') {
    notifySourceMismatch(ctx.fileId);
    return;
  }
  const { fileId, source, node, tag } = ctx;
  if (['html', 'head', 'body'].includes(tag)) {
    toast(t('toast.cannotDuplicate', { tag }), 'warn', 'TriangleAlert');
    return;
  }

  const range = getSourceLineRange(source, node);
  let block = range.ownLines
    ? source.slice(range.lineStart, range.lineEnd).replace(/\s+$/, '')
    : source.slice(node.from, node.to);
  const dupRoot = findRootSourceElement(block);
  if (dupRoot) {
    const existingId = readSourceAttribute(block, dupRoot, 'id');
    if (existingId) {
      const newId = uniqueDuplicateId(existingId, source);
      const idChange = buildAttributeSourceChange(block, dupRoot, 'id', newId);
      if (idChange) block = block.slice(0, idChange.from) + idChange.insert + block.slice(idChange.to);
    }
  }

  let insertAt;
  let insertText;
  if (range.ownLines) {
    insertAt = range.lineEnd;
    insertText = `\n${block}`;
  } else {
    insertAt = node.to;
    insertText = block;
  }
  const rootOffset = insertAt + (range.ownLines ? 1 : 0) + Math.max(0, block.indexOf('<'));
  applySourceChange(fileId, { from: insertAt, to: insertAt, insert: insertText }, { reveal: false });

  const newSource = state.files[fileId].content;
  const newPath = findSourcePathAtOffset(newSource, rootOffset);
  if (newPath) state.selectedPath = newPath;
  setPreviewTitle(fileId);
  updatePreview({ preserveScroll: true });
  scheduleAutosave();
  toast(t('toast.duplicatedElement', { tag }), 'success', 'Copy');
}

function insertSnippet(kind) {
  if (INSERT_BLOCKS[kind]) {
    insertBlock(kind);
    return;
  }
  if (!view) return;
  if (!isHtmlFileId(state.activeFile)) {
    toast(t('toast.htmlOnly'), 'warn', 'TriangleAlert');
    return;
  }
  const snippets = {
    divider: '<hr>\n',
    comment: '<!-- Your comment -->\n',
  };
  const text = snippets[kind];
  if (!text) return;
  const selection = view.state.selection.main;
  view.dispatch({
    changes: { from: selection.from, to: selection.to, insert: text },
    selection: { anchor: selection.from + text.length },
    scrollIntoView: true,
  });
  view.focus();
}

/* ==================================================================
   Files: new, delete, templates and dialogs
================================================================== */

function openModal(dialog) {
  if (!dialog) return;
  if (typeof dialog.showModal === 'function') {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

function closeModal(dialog) {
  if (!dialog) return;
  if (typeof dialog.close === 'function' && dialog.open) dialog.close();
  else dialog.removeAttribute('open');
}

function uniqueFileName(name) {
  if (!state.files[name]) return name;
  const match = name.match(/^(.*?)(\.[A-Za-z0-9]+)$/);
  const base = match ? match[1] : name;
  const ext = match ? match[2] : '';
  let index = 2;
  while (state.files[`${base}-${index}${ext}`]) index += 1;
  return `${base}-${index}${ext}`;
}

function validateNewFileName(raw) {
  let name = String(raw || '').trim();
  if (!name) return { error: t('error.nameRequired') };
  if (/[\\/]/.test(name)) return { error: t('error.noFolders') };
  if (!/\.[A-Za-z0-9]+$/.test(name)) name += '.html';
  const match = name.match(/\.([A-Za-z0-9]+)$/);
  const ext = match[1].toLowerCase();
  name = name.slice(0, name.length - match[1].length) + ext;
  if (!['html', 'css', 'js'].includes(ext)) return { error: t('error.useExt') };
  if (!FILE_NAME_RE.test(name)) return { error: t('error.validChars') };
  if (name.length > 48) return { error: t('error.tooLong') };
  return { name };
}

function createFileRecord(id, content, { open = true } = {}) {
  if (state.files[id]) return state.files[id];
  const meta = metaForFile(id);
  state.files[id] = { ...meta, content, saved: content };
  state.fileOrder.push(id);
  editorStates[id] = makeEditorState(content, meta.language);
  editorScroll[id] = 0;
  renderFileList();
  renderTabs();
  updateMenuStates();
  if (open) openFile(id);
  else scheduleAutosave();
  return state.files[id];
}

function openNewFileDialog() {
  refs.newFileName.value = '';
  refs.newFileError.textContent = '';
  openModal(refs.fileDialog);
  requestAnimationFrame(() => refs.newFileName.focus());
}

function submitNewFile() {
  const validation = validateNewFileName(refs.newFileName.value);
  if (validation.error) {
    refs.newFileError.textContent = validation.error;
    refs.newFileName.focus();
    return;
  }
  const id = validation.name;
  if (state.files[id]) {
    refs.newFileError.textContent = t('error.exists', { id });
    refs.newFileName.focus();
    return;
  }
  createFileRecord(id, starterContent(fileExtension(id), id), { open: true });
  closeModal(refs.fileDialog);
  if (state.showWelcome) enterEditor();
  scheduleAutosave();
  toast(t('toast.created', { id }), 'success', 'FolderOpen');
}

function renderTemplateOptions() {
  refs.templateList.innerHTML = PAGE_TEMPLATE_ORDER.map((key) => {
    const tpl = PAGE_TEMPLATES[key];
    const checked = key === newPageTemplate;
    return `
      <label class="template-option${checked ? ' is-selected' : ''}" data-template="${key}">
        <input type="radio" name="page-template" value="${key}"${checked ? ' checked' : ''}>
        <span class="template-body"><strong>${escapeHtml(t(`template.${key}.label`))}</strong><span>${escapeHtml(t(`template.${key}.desc`))}</span></span>
        <span class="template-meta">HTML</span>
      </label>`;
  }).join('');
}

function selectPageTemplate(key) {
  if (!PAGE_TEMPLATES[key]) return;
  newPageTemplate = key;
  refs.templateList.querySelectorAll('.template-option').forEach((option) => {
    const active = option.dataset.template === key;
    option.classList.toggle('is-selected', active);
    const radio = option.querySelector('input[type="radio"]');
    if (radio) radio.checked = active;
  });
  refs.newPageName.value = uniqueFileName(PAGE_TEMPLATES[key].defaultName);
  refs.newPageError.textContent = '';
}

function openNewPageDialog({ newProject = false } = {}) {
  newProjectFromWelcome = Boolean(newProject);
  newPageTemplate = 'blank';
  renderTemplateOptions();
  refs.newPageName.value = uniqueFileName(PAGE_TEMPLATES.blank.defaultName);
  refs.newPageError.textContent = '';
  openModal(refs.newDialog);
  requestAnimationFrame(() => refs.newPageName.focus());
}

function submitNewPage() {
  const validation = validateNewFileName(refs.newPageName.value);
  if (validation.error) {
    refs.newPageError.textContent = validation.error;
    refs.newPageName.focus();
    return;
  }
  const id = validation.name;
  if (!isHtmlFileId(id)) {
    refs.newPageError.textContent = t('error.pageNeedsHtml');
    refs.newPageName.focus();
    return;
  }
  if (state.files[id]) {
    refs.newPageError.textContent = t('error.exists', { id });
    refs.newPageName.focus();
    return;
  }
  const tpl = PAGE_TEMPLATES[newPageTemplate];
  const html = newPageTemplate === 'blank' ? makeBlankHtml(titleFromFileName(id)) : tpl.html;
  if (newProjectFromWelcome) {
    newProjectFromWelcome = false;
    loadProjectFiles({ [id]: html, 'style.css': tpl.css || starterContent('css') }, [id, 'style.css']);
    closeModal(refs.newDialog);
    toast(t('toast.createdFromTemplate', { id }), 'success', 'FolderOpen');
    return;
  }
  if (tpl.css) appendCssRuleOnce(tpl.cssMarker, tpl.css);
  createFileRecord(id, html, { open: true });
  closeModal(refs.newDialog);
  if (state.showWelcome) enterEditor();
  scheduleAutosave();
  toast(t('toast.createdFromTemplate', { id }), 'success', 'FolderOpen');
}

function requestDeleteFile(id = state.activeFile) {
  const file = state.files[id];
  if (!file) return;
  pendingConfirmAction = () => deleteFile(id);
  refs.confirmTitle.textContent = t('confirm.deleteTitle');
  refs.confirmMessage.textContent = t('confirm.deleteMessage', { id });
  refs.confirmOk.textContent = t('confirm.deleteOk');
  openModal(refs.confirmDialog);
}

function deleteFile(id) {
  const index = state.fileOrder.indexOf(id);
  if (index === -1 || !state.files[id]) return;
  const wasActive = state.activeFile === id;
  const previewWasFile = getPreviewFileId() === id;
  delete state.files[id];
  delete editorStates[id];
  delete editorScroll[id];
  state.fileOrder.splice(index, 1);
  if (state.previewFile === id) state.previewFile = null;

  let previewChanged = previewWasFile;
  if (previewWasFile) {
    const htmlIds = getHtmlFileIds();
    state.previewFile = htmlIds[0] || null;
    state.selectedPath = null;
    state.domCollapsed.clear();
    state.domExpanded.clear();
  }

  if (wasActive) {
    const nextId = state.fileOrder[Math.min(index, state.fileOrder.length - 1)] || null;
    state.activeFile = nextId;
    if (nextId && isHtmlFileId(nextId) && state.previewFile !== nextId) {
      state.previewFile = nextId;
      state.selectedPath = null;
      state.domCollapsed.clear();
      state.domExpanded.clear();
      previewChanged = true;
    }
    if (view) {
      if (nextId) {
        view.setState(editorStates[nextId]);
        view.scrollDOM.scrollTop = editorScroll[nextId] ?? 0;
      } else {
        view.setState(makeEditorState('', 'html'));
      }
    }
  }

  renderFileList();
  renderTabs();
  updateFileStatus();
  updateMenuStates();
  if (previewChanged) {
    setPreviewTitle();
    updatePreview({ preserveScroll: false });
  }
  scheduleAutosave();
  if (wasActive && view) {
    requestAnimationFrame(() => {
      if (!view) return;
      view.requestMeasure();
      view.focus({ preventScroll: true });
    });
  }
  toast(t('toast.deletedFile', { id }), 'info', 'Trash2');
}

function handleAction(action, item) {
  if (!action) return;
  switch (action) {
    case 'new-page':
      openNewPageDialog();
      break;
    case 'new-file':
      openNewFileDialog();
      break;
    case 'open-project':
      openProject();
      break;
    case 'new-project':
      startNewProject();
      break;
    case 'save':
      saveProject();
      break;
    case 'save-as':
      saveProjectAs();
      break;
    case 'open-settings':
      openSettingsDialog();
      break;
    case 'export-project':
      exportProject();
      break;
    case 'download-active':
      downloadFile(state.activeFile);
      break;
    case 'download-index':
      if (state.files['index.html']) downloadFile('index.html');
      break;
    case 'download-css':
      if (state.files['style.css']) downloadFile('style.css');
      break;
    case 'refresh':
      refreshPreviewManually();
      break;
    case 'open-browser':
      openInBrowser();
      break;
    case 'undo':
      undo(view);
      view?.focus();
      break;
    case 'redo':
      redo(view);
      view?.focus();
      break;
    case 'find':
      if (view) {
        view.focus();
        openSearchPanel(view);
      }
      break;
    case 'find-replace':
      openFindDialog();
      break;
    case 'duplicate-element':
      duplicateSelectedElement();
      break;
    case 'delete-element':
      deleteSelectedElement();
      break;
    case 'select-all':
      selectAll(view);
      view?.focus();
      break;
    case 'set-mode':
      setMode(item?.dataset.mode);
      break;
    case 'toggle-panels':
      manualTogglePanels();
      break;
    case 'toggle-theme':
      applyTheme(isLightTheme(state.theme) ? 'dark' : 'light');
      break;
    case 'insert':
      insertSnippet(item?.dataset.snippet);
      break;
    case 'book-apps':
      openBookDialog(item?.dataset.bookUnit || 'all');
      break;
    case 'format-css':
      formatActiveDocument();
      break;
    case 'quick-fix':
      applyQuickFixes();
      break;
    case 'check-updates':
      checkUpdatesFromMenu();
      break;
    case 'toggle-comment':
      if (view) {
        toggleComment(view);
        view.focus();
      }
      break;
    case 'copy-line':
      if (view) {
        copyLineDown(view);
        view.focus();
      }
      break;
    case 'move-line-up':
      if (view) {
        moveLineUp(view);
        view.focus();
      }
      break;
    case 'move-line-down':
      if (view) {
        moveLineDown(view);
        view.focus();
      }
      break;
    case 'indent-more':
      if (view) {
        indentMore(view);
        view.focus();
      }
      break;
    case 'indent-less':
      if (view) {
        indentLess(view);
        view.focus();
      }
      break;
    case 'project-overview':
      openInfoDialog('overview');
      break;
    case 'reset-layout':
      resetView();
      break;
    case 'shortcuts':
      openInfoDialog('shortcuts');
      break;
    case 'about':
      openInfoDialog('about');
      break;
    default:
      break;
  }
}

/* ==================================================================
   Settings dialog
================================================================== */

let updateStatus = { state: 'idle' };
let updateManualCheck = false;
let updateWired = false;
let updateDismissedVersion = null;
let updateStartupScan = false;
let updateScanTimer = null;

function clearScanTimer() {
  if (updateScanTimer) {
    clearTimeout(updateScanTimer);
    updateScanTimer = null;
  }
}

// Every launch runs a short scan with nothing on screen. Only a new version
// opens the update window and asks if the user wants to update.
function startStartupUpdateScan() {
  if (!updaterApi() || !refs.updateDialog) return;
  updateStartupScan = true;
  updateStatus = { state: 'checking', version: APP_VERSION };
  clearScanTimer();
  updateScanTimer = setTimeout(() => {
    updateScanTimer = null;
    updateStartupScan = false;
  }, 15000);
}

function updaterApi() {
  return window.ch1vasUpdater && typeof window.ch1vasUpdater.check === 'function' ? window.ch1vasUpdater : null;
}

function updateStatusText() {
  if (!updaterApi()) return t('settings.updateWebOnly');
  const status = updateStatus || {};
  const version = status.version || APP_VERSION;
  switch (status.state) {
    case 'checking':
      return t('settings.updateChecking');
    case 'available':
      return t('settings.updateAvailable', { version });
    case 'downloading':
      return t('settings.updateDownloading', { version, percent: status.percent || 0 });
    case 'downloaded':
      return t('settings.updateReady', { version });
    case 'not-available':
      return t('settings.updateUpToDate', { version });
    case 'error':
      return t('settings.updateError');
    case 'restarting':
      return t('update.restartingLead', { version });
    default:
      return t('settings.updateIdle');
  }
}

function updateActionsMarkup() {
  if (!updaterApi()) return '';
  const status = updateStatus || {};
  const busy =
    status.state === 'checking' ||
    status.state === 'downloading' ||
    status.state === 'restarting';
  const buttons = [
    `<button class="dialog-btn" id="settings-update-check" type="button"${busy ? ' disabled' : ''}>${escapeHtml(t('settings.checkUpdates'))}</button>`,
  ];
  if (status.state === 'available') {
    buttons.push(
      `<button class="dialog-btn dialog-btn-primary" id="settings-update-download" type="button">${escapeHtml(t('settings.downloadUpdate'))}</button>`,
    );
  }
  if (status.state === 'downloaded') {
    buttons.push(
      `<button class="dialog-btn dialog-btn-primary" id="settings-update-install" type="button">${escapeHtml(t('settings.restartUpdate'))}</button>`,
    );
  }
  return buttons.join('');
}

function refreshSettingsUpdateSection() {
  if (!refs.settingsDialog || !refs.settingsDialog.open || !refs.settingsContent) return;
  const statusEl = refs.settingsContent.querySelector('#settings-update-status');
  const actionsEl = refs.settingsContent.querySelector('#settings-update-actions');
  if (statusEl) statusEl.textContent = updateStatusText();
  if (actionsEl) actionsEl.innerHTML = updateActionsMarkup();
}

function updateDialogMarkup(status) {
  const version = status.version || APP_VERSION;
  if (status.state === 'available') {
    return `
      <div class="dialog-kicker">${icon('Download')}${escapeHtml(t('update.kicker'))}</div>
      <h2 class="dialog-title" id="update-title">${escapeHtml(t('update.availableTitle'))}</h2>
      <p class="dialog-lead">${escapeHtml(t('update.availableLead', { version, current: APP_VERSION }))}</p>
      <div class="dialog-actions">
        <button class="dialog-btn" id="update-later" type="button">${escapeHtml(t('update.later'))}</button>
        <button class="dialog-btn dialog-btn-primary" id="update-download" type="button">${escapeHtml(t('update.downloadNow'))}</button>
      </div>`;
  }
  if (status.state === 'downloading') {
    const percent = Math.max(0, Math.min(100, Number(status.percent) || 0));
    return `
      <div class="dialog-kicker">${icon('Download')}${escapeHtml(t('update.kicker'))}</div>
      <h2 class="dialog-title" id="update-title">${escapeHtml(t('update.downloadingTitle'))}</h2>
      <p class="dialog-lead">${escapeHtml(t('update.downloadingLead', { version }))}</p>
      <div class="update-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></div>
      <p class="update-percent" id="update-percent">${escapeHtml(t('update.percent', { percent }))}</p>`;
  }
  if (status.state === 'downloaded') {
    return `
      <div class="dialog-kicker">${icon('CircleCheck')}${escapeHtml(t('update.kicker'))}</div>
      <h2 class="dialog-title" id="update-title">${escapeHtml(t('update.readyTitle'))}</h2>
      <p class="dialog-lead">${escapeHtml(t('update.readyLead', { version }))}</p>
      <div class="dialog-actions">
        <button class="dialog-btn" id="update-later" type="button">${escapeHtml(t('update.later'))}</button>
        <button class="dialog-btn dialog-btn-primary" id="update-restart" type="button">${escapeHtml(t('update.restart'))}</button>
      </div>`;
  }
  if (status.state === 'restarting') {
    return `
      <div class="dialog-kicker">${icon('RefreshCw')}${escapeHtml(t('update.kicker'))}</div>
      <h2 class="dialog-title" id="update-title">${escapeHtml(t('update.restartingTitle'))}</h2>
      <p class="dialog-lead" style="margin-bottom: 0">${escapeHtml(t('update.restartingLead', { version }))}</p>`;
  }
  if (status.state === 'error') {
    return `
      <div class="dialog-kicker">${icon('TriangleAlert')}${escapeHtml(t('update.kicker'))}</div>
      <h2 class="dialog-title" id="update-title">${escapeHtml(t('update.errorTitle'))}</h2>
      <p class="dialog-lead">${escapeHtml(t('update.errorLead'))}</p>
      <div class="dialog-actions">
        <button class="dialog-btn" id="update-later" type="button">${escapeHtml(t('common.close'))}</button>
        <button class="dialog-btn dialog-btn-primary" id="update-download" type="button">${escapeHtml(t('update.retry'))}</button>
      </div>`;
  }
  return '';
}

function renderUpdateDialog() {
  if (!refs.updateContent || !refs.updateDialog) return;
  const markup = updateDialogMarkup(updateStatus || {});
  if (!markup) {
    closeModal(refs.updateDialog);
    return;
  }
  refs.updateContent.innerHTML = markup;
  refreshIcons(refs.updateContent);
  openModal(refs.updateDialog);
}

function applyUpdateStatus(status, { quiet = false } = {}) {
  if (!status || typeof status !== 'object') return;
  const previous = updateStatus && updateStatus.state;
  updateStatus = status;
  const state = status.state;
  const version = status.version || APP_VERSION;
  if (state === 'checking') {
    // The startup scan stays hidden; the settings section still shows progress.
    refreshSettingsUpdateSection();
    return;
  }
  if (state === 'available') {
    updateStartupScan = false;
    clearScanTimer();
    if (updateManualCheck) updateDismissedVersion = null;
    if (updateManualCheck || updateDismissedVersion !== version || (refs.updateDialog && refs.updateDialog.open)) {
      renderUpdateDialog();
    }
  } else if (state === 'downloading' || state === 'restarting') {
    updateStartupScan = false;
    clearScanTimer();
    renderUpdateDialog();
  } else if (state === 'downloaded') {
    updateStartupScan = false;
    clearScanTimer();
    updateDismissedVersion = null;
    if (previous !== 'downloaded') {
      renderUpdateDialog();
      if (!quiet) toast(t('toast.updateReady', { version }), 'success', 'Download');
    } else if (refs.updateDialog && refs.updateDialog.open) {
      renderUpdateDialog();
    }
  } else if (state === 'error') {
    const scanning = updateStartupScan;
    updateStartupScan = false;
    clearScanTimer();
    if (refs.updateDialog && refs.updateDialog.open && previous === 'downloading') {
      renderUpdateDialog();
    } else {
      closeModal(refs.updateDialog);
      if (!scanning && updateManualCheck && !quiet) toast(t('toast.updateError'), 'warn', 'TriangleAlert');
    }
  } else if (state === 'not-available') {
    // Up to date: the hidden startup scan closes without any window.
    updateStartupScan = false;
    clearScanTimer();
    closeModal(refs.updateDialog);
    if (updateManualCheck && !quiet) toast(t('toast.updateNone'));
  }
  if (state !== 'checking' && state !== 'downloading') updateManualCheck = false;
  refreshSettingsUpdateSection();
}

function requestUpdateDownload() {
  const api = updaterApi();
  if (!api || typeof api.download !== 'function') return;
  if (updateStatus && updateStatus.state === 'downloading') return;
  if (refs.settingsDialog && refs.settingsDialog.open) closeModal(refs.settingsDialog);
  updateStatus = { state: 'downloading', version: (updateStatus && updateStatus.version) || null, percent: 0 };
  renderUpdateDialog();
  api.download();
}

function requestUpdateInstall() {
  const api = updaterApi();
  if (!api) return;
  if (refs.settingsDialog && refs.settingsDialog.open) closeModal(refs.settingsDialog);
  updateStatus = { state: 'restarting', version: (updateStatus && updateStatus.version) || APP_VERSION };
  renderUpdateDialog();
  api.install();
}

function checkUpdatesFromMenu() {
  const api = updaterApi();
  if (!api) {
    toast(t('toast.updateWebOnly'));
    return;
  }
  updateManualCheck = true;
  updateDismissedVersion = null;
  updateStatus = { state: 'checking' };
  toast(t('settings.updateChecking'));
  api.check();
}

function setUpdater() {
  const api = updaterApi();
  if (!api || updateWired) return;
  updateWired = true;
  api.onStatus((status) => {
    if (!status || typeof status !== 'object') return;
    applyUpdateStatus(status);
  });
  if (typeof api.state === 'function') {
    api.state()
      .then((status) => {
        if (!status || typeof status !== 'object') return;
        if (status.state && status.state !== 'idle') applyUpdateStatus(status, { quiet: true });
      })
      .catch(() => {});
  }
  startStartupUpdateScan();
}

function persistSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
  } catch {
    /* Settings still apply in this session. */
  }
}

function themeSwatchMarkup(id) {
  const colors = THEME_SWATCH_COLORS[id] || THEME_SWATCH_COLORS.dark;
  return `<span class="theme-swatch" aria-hidden="true">${colors
    .map((color) => `<span style="background:${color}"></span>`)
    .join('')}</span>`;
}

function renderSettingsDialog() {
  if (!refs.settingsContent) return;
  const api = updaterApi();
  const volume = Math.round(state.settings.soundVolume * 100);
  const themeCards = THEME_IDS.map((id) => {
    const active = state.theme === id;
    return `<button type="button" class="theme-card${active ? ' is-active' : ''}" data-settings-theme="${id}" aria-pressed="${active}">
      ${themeSwatchMarkup(id)}
      <span class="theme-card-name">${escapeHtml(t(`theme.${id}`))}</span>
    </button>`;
  }).join('');
  const soundOptions = SOUND_PACKS.map((id) => {
    const active = state.settings.soundPack === id;
    return `<button type="button" class="sound-option${active ? ' is-active' : ''}" data-settings-sound="${id}" aria-pressed="${active}">${escapeHtml(t(`sound.${id}`))}</button>`;
  }).join('');
  const customName = getCustomSoundName();
  const customStatus = customName
    ? `<span class="custom-sound-name">${icon('Music')}<span>${escapeHtml(customName)}</span></span>`
    : `<span>${escapeHtml(t('settings.noCustomSound'))}</span>`;
  refs.settingsContent.innerHTML = `
    <div class="dialog-kicker">${icon('Settings')}${escapeHtml(t('settings.kicker'))}</div>
    <h2 class="dialog-title" id="settings-title">${escapeHtml(t('settings.title'))}</h2>
    <p class="dialog-lead">${escapeHtml(t('settings.lead'))}</p>
    <p class="dialog-section-label">${escapeHtml(t('settings.themeTitle'))}</p>
    <div class="theme-grid" role="group" aria-label="${escapeHtml(t('settings.themeAria'))}">${themeCards}</div>
    <p class="dialog-section-label">${escapeHtml(t('settings.editorTitle'))}</p>
    <label class="settings-row settings-toggle">
      <input type="checkbox" id="settings-word-wrap"${state.settings.wordWrap ? ' checked' : ''}>
      <span>${escapeHtml(t('settings.wordWrap'))}</span>
    </label>
    <p class="field-hint">${escapeHtml(t('settings.wordWrapLead'))}</p>
    <p class="dialog-section-label">${escapeHtml(t('settings.soundTitle'))}</p>
    <label class="settings-row settings-toggle">
      <input type="checkbox" id="settings-sound-enabled"${state.settings.soundEnabled ? ' checked' : ''}>
      <span>${escapeHtml(t('settings.soundToggle'))}</span>
    </label>
    <p class="field-hint">${escapeHtml(t('settings.soundLead'))}</p>
    <div class="settings-sub">
      <span class="field-label">${escapeHtml(t('settings.soundPack'))}</span>
      <div class="sound-grid" role="group" aria-label="${escapeHtml(t('settings.soundPack'))}">${soundOptions}</div>
    </div>
    <div class="custom-sound">
      <span class="field-label">${escapeHtml(t('settings.customSound'))}</span>
      <div class="custom-sound-status">${customStatus}</div>
      <p class="field-hint">${escapeHtml(t('settings.customSoundLead'))}</p>
      <div class="custom-sound-actions">
        <button class="dialog-btn" id="settings-custom-sound-pick" type="button">${escapeHtml(t(customName ? 'settings.changeSoundFile' : 'settings.chooseSoundFile'))}</button>
        ${customName ? `<button class="dialog-btn" id="settings-custom-sound-remove" type="button">${escapeHtml(t('settings.removeSoundFile'))}</button>` : ''}
      </div>
      <input type="file" id="settings-custom-sound-file" accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac,.webm,.opus" hidden>
    </div>
    <label class="field-label" for="settings-volume">${escapeHtml(t('settings.volume'))} <span id="settings-volume-value">${volume}%</span></label>
    <input class="settings-range" id="settings-volume" type="range" min="0" max="100" step="1" value="${volume}">
    <p class="dialog-section-label">${escapeHtml(t('settings.updateTitle'))}</p>
    <p class="field-hint" id="settings-update-status">${escapeHtml(updateStatusText())}</p>
    ${api ? `<div class="dialog-actions" id="settings-update-actions">${updateActionsMarkup()}</div>` : ''}
    <div class="dialog-actions">
      <button class="dialog-btn" id="settings-test-sound" type="button">${escapeHtml(t('settings.testSound'))}</button>
      <button class="dialog-btn dialog-btn-primary" id="settings-done" type="button">${escapeHtml(t('settings.close'))}</button>
    </div>`;
  refreshIcons(refs.settingsContent);
}

function openSettingsDialog() {
  renderSettingsDialog();
  openModal(refs.settingsDialog);
}

/* ==================================================================
   Book applications (Web Tabanlı Uygulama Geliştirme 11)
================================================================== */

let bookUnit = 'all';
let bookQuery = '';
let bookRowsCache = null;
let bookRowsCacheLang = '';
let bookSearchTimer = null;

function bookUnitLabel(unitId) {
  return t(`book.unit.${unitId}`);
}

function bookExerciseLabel(unitId, ex) {
  const samePage = BOOK_EXERCISES.filter((item) => item.unit === unitId && item.page === ex.page);
  const no = samePage.findIndex((item) => item.key === ex.key) + 1;
  return { no, text: t('book.siraLabel', { page: ex.page, no }) };
}

function getBookRowsCache() {
  if (bookRowsCache && bookRowsCacheLang === state.language) return bookRowsCache;
  const cache = {};
  for (const unit of BOOK_UNITS) {
    const app = unit.apps.map((item) => ({
      token: `${unit.id}:${item.no}`,
      label: t('book.itemLabel', { page: item.page, no: item.no }),
      title: item.title,
      haystack: `${item.page} ${item.no} ${item.title}`.toLowerCase(),
    }));
    const sira = BOOK_EXERCISES.filter((ex) => ex.unit === unit.id).map((ex) => {
      const id = bookExerciseLabel(unit.id, ex);
      return {
        token: `${unit.id}:${ex.key}`,
        label: id.text,
        title: ex.title,
        haystack: `${ex.page} ${id.no} ${ex.key} ${ex.title} sıra sizde sira sizde exercise practice`.toLowerCase(),
      };
    });
    cache[unit.id] = { app, sira };
  }
  bookRowsCache = cache;
  bookRowsCacheLang = state.language;
  return cache;
}

function bookRowsFor(unit, kind) {
  const cache = getBookRowsCache();
  const entry = cache[unit.id];
  return entry ? entry[kind] : [];
}

function bookRowHtml(row) {
  return `
        <div class="book-item">
          <span class="book-item-page">${escapeHtml(row.label)}</span>
          <span class="book-item-title">${escapeHtml(row.title)}</span>
          <button class="dialog-btn dialog-btn-primary" type="button" data-book-add="${row.token}">${escapeHtml(t('book.add'))}</button>
        </div>`;
}

function renderBookTabs() {
  if (!refs.bookTabs) return;
  const tabs = [
    { id: 'all', label: t('book.tabAll') },
    ...BOOK_UNITS.map((unit) => ({ id: unit.id, label: bookUnitLabel(unit.id) })),
    { id: 'sira', label: t('book.tabSira') },
  ];
  refs.bookTabs.innerHTML = tabs
    .map((tab) => `<button class="book-tab${bookUnit === tab.id ? ' is-active' : ''}" type="button" role="tab" aria-selected="${bookUnit === tab.id}" data-book-unit="${tab.id}">${escapeHtml(tab.label)}</button>`)
    .join('');
}

function renderBookList() {
  if (!refs.bookList) return;
  const query = bookQuery.trim().toLowerCase();
  const matches = (row) => !query || row.haystack.includes(query);
  const sections = [];
  for (const unit of BOOK_UNITS) {
    if (bookUnit === 'sira') {
      const rows = bookRowsFor(unit, 'sira').filter(matches);
      if (rows.length) sections.push({ heading: `${bookUnitLabel(unit.id)} · ${t('book.tabSira')}`, rows });
      continue;
    }
    if (bookUnit !== 'all' && bookUnit !== unit.id) continue;
    const apps = bookRowsFor(unit, 'app').filter(matches);
    if (apps.length) sections.push({ heading: bookUnitLabel(unit.id), rows: apps });
    const exercises = bookRowsFor(unit, 'sira').filter(matches);
    if (exercises.length) sections.push({ heading: `${bookUnitLabel(unit.id)} · ${t('book.tabSira')}`, rows: exercises });
  }
  refs.bookList.innerHTML = sections.length
    ? sections
        .map((section) => `<p class="dialog-section-label">${escapeHtml(section.heading)}</p><div class="book-group">${section.rows.map(bookRowHtml).join('')}</div>`)
        .join('')
    : `<p class="field-hint">${escapeHtml(t('book.empty'))}</p>`;
}

function openBookDialog(unit = 'all') {
  if (!refs.bookDialog) return;
  const validTabs = ['all', 'sira', ...BOOK_UNITS.map((item) => item.id)];
  if (bookSearchTimer) {
    clearTimeout(bookSearchTimer);
    bookSearchTimer = null;
  }
  bookUnit = validTabs.includes(unit) ? unit : 'all';
  bookQuery = '';
  if (refs.bookSearch) refs.bookSearch.value = '';
  renderBookTabs();
  renderBookList();
  openModal(refs.bookDialog);
  requestAnimationFrame(() => refs.bookSearch?.focus());
}

function tidyBookHtml(html) {
  return String(html || '')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// Split the book code into index.html and style.css: inline <style> blocks go
// to style.css (formatted, one declaration per line) and the HTML links that
// file. The rest stays as printed in the book.
function splitBookCode(code) {
  const styles = [];
  let html = String(code || '');
  html = html.replace(/[ \t]*<style\b[^>]*>([\s\S]*?)<\/style>[ \t]*\r?\n?/gi, (_match, css) => {
    if (css.trim()) styles.push(css);
    return '';
  });
  const css = formatCss(styles.join('\n'));
  if (css) {
    const link = '<link rel="stylesheet" href="style.css">';
    if (!/<link\b[^>]*href\s*=\s*["'](?:\.\/)?style\.css["']/i.test(html)) {
      if (/<\/head\s*>/i.test(html)) html = html.replace(/<\/head\s*>/i, `  ${link}\n</head>`);
      else html = `${link}\n${html}`;
    }
  }
  return { html: tidyBookHtml(html), css };
}

function setBookFile(id, content) {
  const existing = state.files[id];
  if (existing) {
    existing.content = content;
  } else {
    state.files[id] = { ...metaForFile(id), content, saved: content };
    if (id === 'index.html') state.fileOrder = [id, ...state.fileOrder.filter((item) => item !== id)];
    else state.fileOrder.push(id);
  }
  editorStates[id] = makeEditorState(content, metaForFile(id).language);
  editorScroll[id] = 0;
}

function applyBookAppToProject(code) {
  const { html, css } = splitBookCode(code);
  setBookFile('index.html', html);
  setBookFile('style.css', css);
  if (state.activeFile && state.activeFile !== 'index.html' && view) {
    editorScroll[state.activeFile] = view.scrollDOM.scrollTop;
    editorStates[state.activeFile] = view.state;
  }
  state.activeFile = 'index.html';
  if (view) {
    view.setState(editorStates['index.html']);
    view.scrollDOM.scrollTop = 0;
  }
  state.previewFile = 'index.html';
  state.selectedPath = null;
  state.domCollapsed.clear();
  state.domExpanded.clear();
  renderFileList();
  renderTabs();
  updateFileStatus();
  updateMenuStates();
  setPreviewTitle();
  updatePreview({ preserveScroll: false });
  scheduleAutosave();
}

function addBookApp(token) {
  const [unitId, key] = String(token || '').split(':');
  const unit = BOOK_UNITS.find((item) => item.id === unitId);
  if (!unit) return;
  const isExercise = !/^\d+$/.test(key || '');
  let item = null;
  let page = 0;
  let no = 0;
  if (isExercise) {
    item = BOOK_EXERCISES.find((ex) => ex.unit === unitId && ex.key === key) || null;
    if (!item) return;
    page = item.page;
    no = bookExerciseLabel(unitId, item).no;
  } else {
    no = Number(key);
    item = unit.apps.find((app) => app.no === no) || null;
    if (!item) return;
    page = item.page;
  }
  const run = () => {
    applyBookAppToProject(item.code);
    if (state.showWelcome) enterEditor();
    closeModal(refs.bookDialog);
    toast(t(isExercise ? 'toast.bookSiraAdded' : 'toast.bookAdded', { page, no }), 'success', 'FolderOpen');
  };
  const filled = ['index.html', 'style.css'].filter((id) => isBookTargetFilled(id));
  if (filled.length) {
    pendingConfirmAction = run;
    refs.confirmTitle.textContent = t('confirm.bookTitle');
    refs.confirmMessage.textContent = t('confirm.bookMessage', { files: filled.join(', ') });
    refs.confirmOk.textContent = t('confirm.bookOk');
    openModal(refs.confirmDialog);
    return;
  }
  run();
}

function isBookTargetFilled(id) {
  const file = state.files[id];
  if (!file) return false;
  const text = file.content;
  if (id === 'style.css') return text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, '') !== '';
  const bodyMatch = /<body\b[^>]*>([\s\S]*?)<\/body>/i.exec(text);
  const body = bodyMatch ? bodyMatch[1] : text;
  return body.replace(/<!--[\s\S]*?-->/g, '').trim() !== '';
}

/* ==================================================================
   Toasts and info dialog
================================================================== */

function toast(message, type = 'success', iconName = 'CircleCheck') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.setAttribute('role', 'status');
  el.innerHTML = `${icon(iconName)}<span>${escapeHtml(message)}</span>`;
  refs.toastStack.appendChild(el);
  refreshIcons(el);
  setTimeout(() => el.remove(), 2500);
}

function shortcutRow(label, keys) {
  return `
    <div class="shortcut-row">
      <span>${escapeHtml(label)}</span>
      <span class="shortcut-keys">${keys.map((key) => `<kbd class="key">${escapeHtml(key)}</kbd>`).join('')}</span>
    </div>`;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function openInfoDialog(kind) {
  let markup = '';
  currentInfoKind = kind;

  if (kind === 'shortcuts') {
    markup = `
      <div class="dialog-kicker">${icon('Keyboard')}${escapeHtml(t('dialog.helpKicker'))}</div>
      <h2 class="dialog-title" id="dialog-title">${escapeHtml(t('info.shortcutsTitle'))}</h2>
      <p class="dialog-lead">${escapeHtml(t('info.shortcutsLead'))}</p>
      <div class="shortcut-list">
        ${shortcutRow(t('shortcuts.save'), [MOD_KEY, 'S'])}
        ${shortcutRow(t('shortcuts.saveAs'), [MOD_KEY, SHIFT_KEY, 'S'])}
        ${shortcutRow(t('shortcuts.format'), [MOD_KEY, SHIFT_KEY, 'F'])}
        ${shortcutRow(t('shortcuts.undo'), [MOD_KEY, 'Z'])}
        ${shortcutRow(t('shortcuts.redo'), [MOD_KEY, SHIFT_KEY, 'Z'])}
        ${shortcutRow(t('shortcuts.find'), [MOD_KEY, 'F'])}
        ${shortcutRow(t('shortcuts.findReplace'), [MOD_KEY, 'H'])}
        ${shortcutRow(t('shortcuts.closeTag'), ['Tab'])}
        ${shortcutRow(t('shortcuts.duplicate'), [MOD_KEY, 'D'])}
        ${shortcutRow(t('shortcuts.delete'), ['Delete'])}
        ${shortcutRow(t('shortcuts.viewCode'), [MOD_KEY, '1'])}
        ${shortcutRow(t('shortcuts.viewSplit'), [MOD_KEY, '2'])}
        ${shortcutRow(t('shortcuts.viewLive'), [MOD_KEY, '3'])}
        ${shortcutRow(t('shortcuts.panels'), [MOD_KEY, 'B'])}
        ${shortcutRow(t('shortcuts.settings'), [MOD_KEY, ','])}
        ${shortcutRow(t('shortcuts.resize'), [t('shortcuts.dragDivider')])}
        ${shortcutRow(t('shortcuts.resetSplit'), [t('shortcuts.dblDivider')])}
        ${shortcutRow(t('shortcuts.moveDivider'), ['←', '→'])}
      </div>
      <p class="dialog-section-label">${escapeHtml(t('info.previewTitle'))}</p>
      <p class="dialog-lead" style="margin-bottom: 0">${escapeHtml(t('info.previewLead'))}</p>`;
  } else if (kind === 'about') {
    markup = `
      <div class="about-head">
        <div class="about-mark">${icon('CodeXml')}</div>
        <div>
          <h2 class="about-name" id="dialog-title">Ch1vas Code</h2>
          <div class="about-version">${escapeHtml(t('info.version', { version: APP_VERSION }))}</div>
        </div>
      </div>
      <p class="dialog-lead">${escapeHtml(t('info.aboutLead'))}</p>
      <ul class="about-points">
        <li>${icon('CircleCheck')}<span>${escapeHtml(t('info.about1'))}</span></li>
        <li>${icon('CircleCheck')}<span>${escapeHtml(t('info.about2'))}</span></li>
        <li>${icon('CircleCheck')}<span>${escapeHtml(t('info.about3'))}</span></li>
        <li>${icon('CircleCheck')}<span>${escapeHtml(t('info.about4'))}</span></li>
        <li>${icon('CircleCheck')}<span>${escapeHtml(t('info.about5'))}</span></li>
      </ul>`;
  } else {
    const files = state.fileOrder
      .map((id) => {
        const file = state.files[id];
        if (!file) return '';
        const content = file.content;
        const lines = content === '' ? 0 : content.split('\n').length;
        const bytes = new Blob([content]).size;
        return `
        <div class="overview-file">
          <span class="file-type">${file.label}</span>
          <span class="overview-file-name">${escapeHtml(id)}</span>
          <span class="overview-file-meta">${escapeHtml(t('info.lines', { lines, size: formatBytes(bytes) }))}</span>
        </div>`;
      })
      .join('');
    const totalLines = state.fileOrder.reduce((sum, id) => {
      const content = state.files[id]?.content ?? '';
      return sum + (content === '' ? 0 : content.split('\n').length);
    }, 0);
    const totalBytes = state.fileOrder.reduce((sum, id) => sum + new Blob([state.files[id]?.content ?? '']).size, 0);
    const dirtyCount = state.fileOrder.filter((id) => state.files[id] && state.files[id].content !== state.files[id].saved).length;
    const saveLabel = dirtyCount
      ? t(dirtyCount === 1 ? 'info.unsavedOne' : 'info.unsavedMany', { count: dirtyCount })
      : t('info.allSaved');

    markup = `
      <div class="dialog-kicker">${icon('FolderOpen')}${escapeHtml(t('dialog.siteKicker'))}</div>
      <h2 class="dialog-title" id="dialog-title">ch1vas-project</h2>
      <p class="dialog-lead">${escapeHtml(t('info.overviewLead'))}</p>
      <div class="overview-grid">
        <div class="overview-stat"><strong>${state.fileOrder.length}</strong><span>${escapeHtml(t('info.statFiles'))}</span></div>
        <div class="overview-stat"><strong>${totalLines}</strong><span>${escapeHtml(t('info.statLines'))}</span></div>
        <div class="overview-stat"><strong>${formatBytes(totalBytes)}</strong><span>${escapeHtml(t('info.statSize'))}</span></div>
      </div>
      <div class="overview-files">${files}</div>
      <p class="dialog-section-label">${escapeHtml(saveLabel)}</p>`;
  }

  refs.dialogContent.innerHTML = markup;
  refreshIcons(refs.dialog);
  if (typeof refs.dialog.showModal === 'function') {
    if (!refs.dialog.open) refs.dialog.showModal();
  } else {
    refs.dialog.setAttribute('open', '');
  }
}

function closeInfoDialog() {
  currentInfoKind = null;
  if (typeof refs.dialog.close === 'function' && refs.dialog.open) refs.dialog.close();
  else refs.dialog.removeAttribute('open');
}

/* ==================================================================
   Event wiring
================================================================== */

function bindEvents() {
  window.addEventListener('keydown', handleGlobalKeySound, true);

  if (refs.welcomeScreen) {
    refs.welcomeScreen.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-welcome-tab]');
      if (tab) {
        setWelcomeTab(tab.dataset.welcomeTab);
        return;
      }
      const button = event.target.closest('[data-welcome-action]');
      if (!button) return;
      const action = button.dataset.welcomeAction;
      if (action === 'quick-start') startNewProject();
      else if (action === 'templates') openNewPageDialog({ newProject: true });
      else if (action === 'open') openProject();
    });
  }

  refs.langSwitch.addEventListener('click', (event) => {
    const button = event.target.closest('.lang-btn');
    if (!button || !button.dataset.lang || button.dataset.lang === state.language) return;
    applyLanguage(button.dataset.lang, { persist: true });
  });

  refs.themeToggle.addEventListener('click', () => {
    applyTheme(isLightTheme(state.theme) ? 'dark' : 'light');
  });

  if (refs.bookClose) refs.bookClose.addEventListener('click', () => closeModal(refs.bookDialog));
  if (refs.updateContent) {
    refs.updateContent.addEventListener('click', (event) => {
      if (event.target.closest('#update-download')) {
        requestUpdateDownload();
        return;
      }
      if (event.target.closest('#update-restart')) {
        requestUpdateInstall();
        return;
      }
      if (event.target.closest('#update-later')) {
        const current = updateStatus && updateStatus.state;
        if (current === 'available') {
          updateDismissedVersion = updateStatus.version || APP_VERSION;
        }
        closeModal(refs.updateDialog);
      }
    });
  }
  if (refs.updateDialog) {
    refs.updateDialog.addEventListener('cancel', (event) => {
      const state = updateStatus && updateStatus.state;
      if (state === 'downloading' || state === 'restarting') {
        event.preventDefault();
        return;
      }
      if (state === 'available') updateDismissedVersion = updateStatus.version || APP_VERSION;
    });
  }
  if (refs.bookDialog) {
    refs.bookDialog.addEventListener('click', (event) => {
      if (event.target === refs.bookDialog) closeModal(refs.bookDialog);
    });
  }
  if (refs.bookTabs) {
    refs.bookTabs.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-book-unit]');
      if (!tab) return;
      if (bookSearchTimer) {
        clearTimeout(bookSearchTimer);
        bookSearchTimer = null;
      }
      bookUnit = tab.dataset.bookUnit;
      renderBookTabs();
      renderBookList();
    });
  }
  if (refs.bookSearch) {
    refs.bookSearch.addEventListener('input', () => {
      bookQuery = refs.bookSearch.value;
      if (bookSearchTimer) clearTimeout(bookSearchTimer);
      bookSearchTimer = setTimeout(() => {
        bookSearchTimer = null;
        renderBookList();
      }, 90);
    });
  }
  if (refs.bookList) {
    refs.bookList.addEventListener('click', (event) => {
      const button = event.target.closest('[data-book-add]');
      if (!button) return;
      addBookApp(button.dataset.bookAdd);
    });
  }

  if (refs.settingsBtn) refs.settingsBtn.addEventListener('click', openSettingsDialog);
  if (refs.settingsClose) refs.settingsClose.addEventListener('click', () => closeModal(refs.settingsDialog));
  if (refs.settingsDialog) {
    refs.settingsDialog.addEventListener('click', (event) => {
      if (event.target === refs.settingsDialog) closeModal(refs.settingsDialog);
    });
  }
  if (refs.settingsContent) {
    refs.settingsContent.addEventListener('click', async (event) => {
      const themeButton = event.target.closest('[data-settings-theme]');
      if (themeButton) {
        applyTheme(themeButton.dataset.settingsTheme);
        return;
      }
      const soundButton = event.target.closest('[data-settings-sound]');
      if (soundButton) {
        const id = soundButton.dataset.settingsSound;
        state.settings.soundPack = id;
        persistSettings();
        if (id === CUSTOM_SOUND_PACK && !getCustomSoundName()) {
          renderSettingsDialog();
          refs.settingsContent.querySelector('#settings-custom-sound-file')?.click();
          return;
        }
        playKeySound(state.settings.soundPack, state.settings.soundVolume);
        renderSettingsDialog();
        refs.settingsContent.querySelector(`[data-settings-sound="${id}"]`)?.focus();
        return;
      }
      if (event.target.closest('#settings-custom-sound-pick')) {
        refs.settingsContent.querySelector('#settings-custom-sound-file')?.click();
        return;
      }
      if (event.target.closest('#settings-custom-sound-remove')) {
        try {
          await removeCustomSound();
        } catch {
          /* ignore */
        }
        if (state.settings.soundPack === CUSTOM_SOUND_PACK) state.settings.soundPack = 'mechanical';
        persistSettings();
        toast(t('toast.customSoundRemoved'));
        renderSettingsDialog();
        return;
      }
      if (event.target.closest('#settings-test-sound')) {
        playKeySound(state.settings.soundPack, state.settings.soundVolume);
        return;
      }
      if (event.target.closest('#settings-update-check')) {
        const updater = updaterApi();
        if (!updater) return;
        updateManualCheck = true;
        updateDismissedVersion = null;
        updateStatus = { state: 'checking' };
        refreshSettingsUpdateSection();
        updater.check();
        return;
      }
      if (event.target.closest('#settings-update-download')) {
        requestUpdateDownload();
        return;
      }
      if (event.target.closest('#settings-update-install')) {
        requestUpdateInstall();
        return;
      }
      if (event.target.closest('#settings-done')) closeModal(refs.settingsDialog);
    });
    refs.settingsContent.addEventListener('input', (event) => {
      if (event.target.id !== 'settings-volume') return;
      state.settings.soundVolume = clamp(Number(event.target.value) / 100, 0, 1);
      persistSettings();
      const value = refs.settingsContent.querySelector('#settings-volume-value');
      if (value) value.textContent = `${Math.round(state.settings.soundVolume * 100)}%`;
    });
    refs.settingsContent.addEventListener('change', async (event) => {
      if (event.target.id === 'settings-custom-sound-file') {
        const file = event.target.files && event.target.files[0];
        event.target.value = '';
        if (!file) return;
        try {
          const name = await setCustomSoundFile(file);
          state.settings.soundPack = CUSTOM_SOUND_PACK;
          persistSettings();
          toast(t('toast.customSoundSet', { name }));
          renderSettingsDialog();
          playKeySound(state.settings.soundPack, state.settings.soundVolume);
        } catch (error) {
          const code = String((error && error.message) || '');
          if (code === 'too-large') toast(t('toast.customSoundTooLarge'), 'warn', 'TriangleAlert');
          else if (code === 'decode') toast(t('toast.customSoundError'), 'warn', 'TriangleAlert');
          else toast(t('toast.customSoundInvalid'), 'warn', 'TriangleAlert');
        }
        return;
      }
      if (event.target.id === 'settings-sound-enabled') {
        state.settings.soundEnabled = Boolean(event.target.checked);
        persistSettings();
        if (state.settings.soundEnabled) playKeySound(state.settings.soundPack, state.settings.soundVolume);
        return;
      }
      if (event.target.id === 'settings-word-wrap') {
        state.settings.wordWrap = Boolean(event.target.checked);
        persistSettings();
        updateEditorWrap();
        return;
      }
      if (event.target.id === 'settings-volume') {
        playKeySound(state.settings.soundPack, state.settings.soundVolume);
      }
    });
  }

  refs.modeSwitch.addEventListener('click', (event) => {
    const button = event.target.closest('.view-btn');
    if (button) setMode(button.dataset.mode);
  });

  refs.devicePresets.addEventListener('click', (event) => {
    const button = event.target.closest('.device-btn');
    if (button) setPreviewDevice(button.dataset.device);
  });
  refs.previewWidthInput.addEventListener('input', handlePreviewWidthInput);
  refs.previewWidthInput.addEventListener('blur', commitPreviewWidthInput);
  refs.previewWidthInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      commitPreviewWidthInput();
      refs.previewWidthInput.blur();
    } else if (event.key === 'Escape') {
      refs.previewWidthInput.value = state.previewDevice === 'custom' && state.previewWidth ? String(state.previewWidth) : '';
      refs.previewWidthInput.classList.remove('is-invalid');
      refs.previewWidthInput.blur();
    }
  });

  refs.panelToggle.addEventListener('click', manualTogglePanels);
  refs.saveProject.addEventListener('click', saveProject);
  refs.refreshPreview.addEventListener('click', refreshPreviewManually);
  if (refs.openBrowser) refs.openBrowser.addEventListener('click', openInBrowser);
  refs.exportProject.addEventListener('click', exportProject);
  if (refs.formatCssBtn) refs.formatCssBtn.addEventListener('click', formatActiveDocument);
  if (refs.quickFixBtn) refs.quickFixBtn.addEventListener('click', applyQuickFixes);
  if (refs.consoleToggle) refs.consoleToggle.addEventListener('click', () => setConsoleOpen(!consoleOpen));
  if (refs.consoleClear) refs.consoleClear.addEventListener('click', clearPreviewConsole);
  window.addEventListener('message', handlePreviewMessage);
  refs.newFileBtn.addEventListener('click', openNewFileDialog);
  refs.deleteFileBtn.addEventListener('click', () => requestDeleteFile(state.activeFile));

  refs.fileList.addEventListener('click', (event) => {
    const row = event.target.closest('.file-row');
    if (row) openFile(row.dataset.file);
  });

  refs.tabbar.addEventListener('click', (event) => {
    const tab = event.target.closest('.tab');
    if (tab) openFile(tab.dataset.file);
  });

  refs.domTree.addEventListener('click', (event) => {
    const toggle = event.target.closest('[data-dom-toggle]');
    if (toggle) {
      const key = toggle.dataset.domToggle;
      const expanded = toggle.closest('.dom-row')?.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        state.domCollapsed.add(key);
        state.domExpanded.delete(key);
      } else {
        state.domCollapsed.delete(key);
        state.domExpanded.add(key);
      }
      renderDomTree();
      return;
    }
    const row = event.target.closest('.dom-row');
    if (!row) return;
    const doc = refs.frame.contentDocument;
    const el = resolvePath(doc, parsePath(row.dataset.path));
    if (el) selectElement(el);
  });

  refs.statusPath.addEventListener('click', (event) => {
    const crumb = event.target.closest('.crumb');
    if (!crumb) return;
    const doc = refs.frame.contentDocument;
    const el = resolvePath(doc, parsePath(crumb.dataset.path));
    if (el) selectElement(el);
  });

  refs.copySelector.addEventListener('click', handleCopySelector);
  refs.duplicateElement.addEventListener('click', duplicateSelectedElement);
  refs.deleteElement.addEventListener('click', deleteSelectedElement);

  refs.propsBody.addEventListener('input', handlePropertyInput);
  refs.propsBody.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.matches('.prop-input')) {
      event.preventDefault();
      event.target.blur();
    }
  });

  refs.cssRules.addEventListener('input', handleCssInput);
  refs.cssRules.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.matches('.css-input')) {
      event.preventDefault();
      event.target.blur();
    }
  });
  refs.cssRules.addEventListener('focusout', () => {
    requestAnimationFrame(() => {
      if (refs.cssRules.contains(document.activeElement)) return;
      const el = getSelectedElement();
      if (el) renderCssRules(el);
    });
  });

  refs.frame.addEventListener('load', handlePreviewLoad);

  initSplitter();

  refs.dialogClose.addEventListener('click', closeInfoDialog);
  refs.dialog.addEventListener('click', (event) => {
    if (event.target === refs.dialog) closeInfoDialog();
  });
  refs.dialog.addEventListener('close', () => {
    currentInfoKind = null;
  });

  refs.newDialog.addEventListener('close', () => {
    newProjectFromWelcome = false;
  });
  refs.newDialogClose.addEventListener('click', () => closeModal(refs.newDialog));
  refs.newDialogCancel.addEventListener('click', () => closeModal(refs.newDialog));
  refs.newDialogCreate.addEventListener('click', submitNewPage);
  refs.newDialog.addEventListener('click', (event) => {
    if (event.target === refs.newDialog) closeModal(refs.newDialog);
  });
  refs.templateList.addEventListener('change', (event) => {
    const radio = event.target.closest('input[name="page-template"]');
    if (radio) selectPageTemplate(radio.value);
  });
  refs.newPageName.addEventListener('input', () => {
    refs.newPageError.textContent = '';
  });
  refs.newPageName.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      submitNewPage();
    }
  });

  refs.fileDialogClose.addEventListener('click', () => closeModal(refs.fileDialog));
  refs.fileDialogCancel.addEventListener('click', () => closeModal(refs.fileDialog));
  refs.fileDialog.addEventListener('click', (event) => {
    if (event.target === refs.fileDialog) closeModal(refs.fileDialog);
  });
  refs.fileForm.addEventListener('submit', (event) => {
    event.preventDefault();
    submitNewFile();
  });
  refs.newFileName.addEventListener('input', () => {
    refs.newFileError.textContent = '';
  });

  refs.confirmOk.addEventListener('click', () => {
    const action = pendingConfirmAction;
    pendingConfirmAction = null;
    closeModal(refs.confirmDialog);
    if (typeof action === 'function') action();
  });
  refs.confirmCancel.addEventListener('click', () => {
    pendingConfirmAction = null;
    closeModal(refs.confirmDialog);
  });
  refs.confirmDialog.addEventListener('click', (event) => {
    if (event.target === refs.confirmDialog) {
      pendingConfirmAction = null;
      closeModal(refs.confirmDialog);
    }
  });
  refs.confirmDialog.addEventListener('close', () => {
    pendingConfirmAction = null;
  });

  refs.findDialogClose.addEventListener('click', closeFindDialog);
  refs.findCancel.addEventListener('click', closeFindDialog);
  refs.findDialog.addEventListener('click', (event) => {
    if (event.target === refs.findDialog) closeFindDialog();
  });
  refs.findDialog.addEventListener('close', () => {
    findMatch = null;
    if (view) {
      view.dispatch({ effects: setFindHighlight.of(null) });
      editorStates[state.activeFile] = view.state;
      if (!document.querySelector('dialog[open]')) view.focus({ preventScroll: true });
    }
  });
  refs.findQuery.addEventListener('input', () => {
    findMatch = null;
    if (view) {
      view.dispatch({ effects: setFindHighlight.of(null) });
      editorStates[state.activeFile] = view.state;
    }
    setFindStatus(t(refs.findQuery.value ? 'find.pressNext' : 'find.typeWord'));
  });
  refs.findMatchCase.addEventListener('change', () => {
    findMatch = null;
    if (view) {
      view.dispatch({ effects: setFindHighlight.of(null) });
      editorStates[state.activeFile] = view.state;
    }
    if (refs.findQuery.value) setFindStatus(t('find.pressNext'));
  });
  refs.findQuery.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      findNextInDialog();
    }
  });
  refs.findReplaceQuery.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      replaceCurrentInDialog();
    }
  });
  refs.findNext.addEventListener('click', findNextInDialog);
  refs.findReplace.addEventListener('click', replaceCurrentInDialog);
  refs.findReplaceAll.addEventListener('click', replaceAllInDialog);

  bindMenus();

  window.addEventListener('keydown', (event) => {
    const mod = event.metaKey || event.ctrlKey;
    if (mod && !event.altKey) {
      const key = event.key.toLowerCase();
      if (key === 'h') {
        if (refs.findDialog.open || document.querySelector('dialog[open]')) return;
        event.preventDefault();
        openFindDialog();
        return;
      }
      if (key === 'f' && event.shiftKey) {
        if (document.querySelector('dialog[open]')) return;
        event.preventDefault();
        formatActiveDocument();
        return;
      }
      if (key === 's') {
        event.preventDefault();
        if (event.shiftKey) saveProjectAs();
        else saveProject();
        return;
      }
      if (key === 'o') {
        event.preventDefault();
        openProject();
        return;
      }
      if (key === ',') {
        event.preventDefault();
        openSettingsDialog();
        return;
      }
      if (key === '1' || key === '2' || key === '3') {
        event.preventDefault();
        setMode(MODES[Number(key) - 1]);
        return;
      }
      if (key === 'b') {
        event.preventDefault();
        manualTogglePanels();
        return;
      }
    }
    if (event.key === 'Escape') {
      document.querySelectorAll('.menu.open').forEach((menu) => {
        menu.classList.remove('open');
        menu.querySelector('.menu-trigger')?.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Auto-collapse the sidebar on narrow screens; restore it after widening again.
  let wasNarrow = window.innerWidth < AUTO_COLLAPSE_WIDTH;
  window.addEventListener('resize', () => {
    const narrow = window.innerWidth < AUTO_COLLAPSE_WIDTH;
    if (narrow === wasNarrow) return;
    wasNarrow = narrow;
    if (narrow) {
      autoCollapsedPanels = true;
      setSidebarCollapsed(true);
    } else if (autoCollapsedPanels) {
      autoCollapsedPanels = false;
      setSidebarCollapsed(false);
    }
  });

  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(() => {
      if (propRaf) return;
      propRaf = requestAnimationFrame(() => {
        propRaf = 0;
        refreshSelectedInspector();
      });
    });
    observer.observe(refs.previewPane);
  }

  // Write any pending autosave before the tab closes.
  window.addEventListener('beforeunload', () => {
    if (autosaveTimer) {
      clearTimeout(autosaveTimer);
      autosaveTimer = null;
      persistProject({ refresh: false });
    }
  });
}

/* ==================================================================
   Boot
================================================================== */

function init() {
  loadStoredCustomSound().catch(() => {});
  if (IS_MAC) {
    document.querySelectorAll('.menu-shortcut').forEach((el) => {
      el.textContent = el.textContent.replace(/Ctrl/g, '⌘').replace(/Shift/g, '⇧').replace(/Alt/g, '⌥');
    });
  }

  refreshIcons(document);

  initEditor();
  bindEvents();
  setUpdater();

  applyTheme(state.theme, { persist: false });
  applyLanguage(state.language, { persist: false });
  renderFileList();
  renderTabs();
  updateSaveState();
  updateFileStatus();
  refs.workspace.classList.toggle('panels-collapsed', state.sidebarCollapsed);
  updatePanelToggle();
  updateMenuStates();
  renderPropertiesEmpty();
  setMode('split');
  setSplit(state.split);
  applyPreviewWidth({ resetScroll: true });

  setPreviewTitle();
  updatePreview({ preserveScroll: false });
  updateWelcomeInfo();
  if (refs.appShell) refs.appShell.classList.toggle('is-welcome', state.showWelcome);
  if (refs.welcomeScreen) refs.welcomeScreen.hidden = !state.showWelcome;
  if (!state.showWelcome) view.focus({ preventScroll: true });
}

init();
