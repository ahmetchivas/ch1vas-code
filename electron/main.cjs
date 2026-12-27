const { app, BrowserWindow, Menu, dialog, ipcMain, session, shell } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const http = require('node:http');
const crypto = require('node:crypto');
const { autoUpdater } = require('electron-updater');

app.setName('Ch1vas Code');
if (process.platform === 'win32') app.setAppUserModelId('com.ch1vas.code');

function uniqueDownloadPath(dir, filename) {
  const safeName = path.basename(filename || 'download');
  const ext = path.extname(safeName);
  const base = ext ? safeName.slice(0, -ext.length) : safeName;
  let candidate = path.join(dir, safeName);
  let index = 2;
  while (fs.existsSync(candidate)) {
    candidate = path.join(dir, `${base} (${index})${ext}`);
    index += 1;
  }
  return candidate;
}

function createWindow() {
  const iconPath = path.join(__dirname, '..', 'dist', 'icon.png');
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    show: false,
    backgroundColor: '#1e1e1e',
    title: 'Ch1vas Code',
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });

  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (url === win.webContents.getURL()) return;
    event.preventDefault();
    if (/^https?:/i.test(url)) shell.openExternal(url);
  });
}

// Small local server for "Open in browser": it serves only the page that the
// user asked to open, on 127.0.0.1 with a one-time token, so the default
// browser can show the code without saving any files.
let previewServer = null;
let previewServerPort = 0;
let previewPage = null;

function ensurePreviewServer() {
  if (previewServer) return Promise.resolve(previewServerPort);
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      let pathname = '/';
      try {
        pathname = new URL(req.url || '/', 'http://127.0.0.1').pathname;
      } catch {
        pathname = '/';
      }
      const match = /^\/preview\/([a-f0-9]{32})\/?$/.exec(pathname);
      if (!match || !previewPage || match[1] !== previewPage.token) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
        return;
      }
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(previewPage.html);
    });
    server.on('error', (error) => {
      previewServer = null;
      previewServerPort = 0;
      reject(error);
    });
    server.listen(0, '127.0.0.1', () => {
      previewServer = server;
      previewServerPort = server.address().port;
      resolve(previewServerPort);
    });
  });
}

function registerProjectHandlers() {
  // Ask the user for a project folder (Dreamweaver-style "Save in" folder).
  ipcMain.handle('ch1vas:pick-folder', async (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    const result = await dialog.showOpenDialog(win, {
      title: 'Ch1vas Code - Project folder',
      properties: ['openDirectory', 'createDirectory'],
    });
    if (result.canceled || !result.filePaths.length) return null;
    return result.filePaths[0];
  });

  // Open a project folder: read the HTML, CSS and JS files inside it.
  ipcMain.handle('ch1vas:open-folder', async (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    const result = await dialog.showOpenDialog(win, {
      title: 'Ch1vas Code - Open project folder',
      properties: ['openDirectory'],
    });
    if (result.canceled || !result.filePaths.length) return null;
    const folder = result.filePaths[0];
    const order = [];
    const files = {};
    try {
      const entries = fs.readdirSync(folder, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isFile()) continue;
        if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.(html|css|js)$/.test(entry.name)) continue;
        const full = path.join(folder, entry.name);
        if (fs.statSync(full).size > 4 * 1024 * 1024) continue;
        files[entry.name] = fs.readFileSync(full, 'utf8');
        order.push(entry.name);
      }
      const rank = (name) =>
        name === 'index.html' ? 0 : name.endsWith('.html') ? 1 : name === 'style.css' ? 2 : name.endsWith('.css') ? 3 : 4;
      order.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
      return { folder, files, order };
    } catch (error) {
      return { folder, files: {}, order: [], error: String((error && error.message) || error) };
    }
  });

  // Open the current page in the user's default browser.
  ipcMain.handle('ch1vas:open-in-browser', async (_event, payload) => {
    try {
      const html = payload && typeof payload.html === 'string' ? payload.html : '';
      if (!html.trim()) return { ok: false, error: 'No HTML to show' };
      const port = await ensurePreviewServer();
      previewPage = { token: crypto.randomBytes(16).toString('hex'), html };
      const url = `http://127.0.0.1:${port}/preview/${previewPage.token}/`;
      await shell.openExternal(url);
      return { ok: true, url };
    } catch (error) {
      return { ok: false, error: String((error && error.message) || error) };
    }
  });

  // Write the project files (HTML, CSS, JS) into the chosen folder.
  ipcMain.handle('ch1vas:save-files', async (_event, folder, files) => {
    try {
      if (typeof folder !== 'string' || !folder) return { ok: false, error: 'No folder selected' };
      if (!Array.isArray(files)) return { ok: false, error: 'No files to save' };
      fs.mkdirSync(folder, { recursive: true });
      for (const item of files) {
        const name = String(item && item.name ? item.name : '');
        if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.(html|css|js)$/.test(name)) {
          return { ok: false, error: `Invalid file name: ${name}` };
        }
        fs.writeFileSync(path.join(folder, name), String(item.content == null ? '' : item.content), 'utf8');
      }
      return { ok: true, count: files.length };
    } catch (error) {
      return { ok: false, error: String((error && error.message) || error) };
    }
  });
}

let updateStatus = { state: 'idle' };
let pendingUpdateVersion = null;
let updateCheckPending = false;
let updateDownloadPending = false;

function sendUpdateStatus(status) {
  updateStatus = status;
  for (const win of BrowserWindow.getAllWindows()) {
    if (!win.isDestroyed()) win.webContents.send('ch1vas:update-status', status);
  }
}

function registerUpdateHandlers() {
  ipcMain.handle('ch1vas:update-state', () => updateStatus);

  ipcMain.handle('ch1vas:update-check', async () => {
    if (!app.isPackaged) {
      const status = { state: 'not-available', version: app.getVersion(), dev: true };
      sendUpdateStatus(status);
      return status;
    }
    if (updateCheckPending) return updateStatus;
    updateCheckPending = true;
    try {
      await autoUpdater.checkForUpdates();
    } catch (error) {
      sendUpdateStatus({ state: 'error', message: String((error && error.message) || error) });
    } finally {
      updateCheckPending = false;
    }
    return updateStatus;
  });

  // The user starts the download from the in-app update window.
  ipcMain.handle('ch1vas:update-download', async () => {
    if (!app.isPackaged) return updateStatus;
    if (updateDownloadPending || !pendingUpdateVersion) return updateStatus;
    updateDownloadPending = true;
    try {
      await autoUpdater.downloadUpdate();
    } catch (error) {
      sendUpdateStatus({ state: 'error', message: String((error && error.message) || error) });
    } finally {
      updateDownloadPending = false;
    }
    return updateStatus;
  });

  // Silent install: the installer runs with /S and starts the new app again.
  ipcMain.handle('ch1vas:update-install', () => {
    if (!app.isPackaged) return false;
    setImmediate(() => autoUpdater.quitAndInstall(true, true));
    return true;
  });

  if (!app.isPackaged) return;

  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.autoRunAppAfterInstall = true;

  autoUpdater.on('checking-for-update', () => {
    sendUpdateStatus({ state: 'checking', version: app.getVersion() });
  });
  autoUpdater.on('update-available', (info) => {
    pendingUpdateVersion = (info && info.version) || null;
    updateDownloadPending = false;
    sendUpdateStatus({ state: 'available', version: pendingUpdateVersion });
  });
  autoUpdater.on('update-not-available', (info) => {
    pendingUpdateVersion = null;
    sendUpdateStatus({ state: 'not-available', version: (info && info.version) || app.getVersion() });
  });
  autoUpdater.on('download-progress', (progress) => {
    sendUpdateStatus({
      state: 'downloading',
      version: pendingUpdateVersion,
      percent: Math.max(0, Math.min(100, Math.round((progress && progress.percent) || 0))),
    });
  });
  autoUpdater.on('update-downloaded', (info) => {
    pendingUpdateVersion = (info && info.version) || pendingUpdateVersion;
    sendUpdateStatus({ state: 'downloaded', version: pendingUpdateVersion });
  });
  autoUpdater.on('error', (error) => {
    sendUpdateStatus({ state: 'error', message: String((error && error.message) || error) });
  });

  // Short scan on every launch: it stays hidden. Only a new version opens the
  // update window and asks the user if they want to update.
  setTimeout(() => {
    if (updateCheckPending) return;
    updateCheckPending = true;
    sendUpdateStatus({ state: 'checking', version: app.getVersion() });
    autoUpdater
      .checkForUpdates()
      .catch((error) => {
        sendUpdateStatus({ state: 'error', message: String((error && error.message) || error) });
      })
      .finally(() => {
        updateCheckPending = false;
      });
  }, 800);
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  registerProjectHandlers();
  registerUpdateHandlers();

  // Exported HTML/CSS/JS files go straight to the user's Downloads folder.
  session.defaultSession.on('will-download', (event, item) => {
    try {
      item.setSavePath(uniqueDownloadPath(app.getPath('downloads'), item.getFilename()));
    } catch {
      /* Fall back to Electron's default download handling. */
    }
  });

  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('before-quit', () => {
  if (previewServer) {
    try {
      previewServer.close();
    } catch {
      /* The server is already closed. */
    }
    previewServer = null;
    previewServerPort = 0;
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
