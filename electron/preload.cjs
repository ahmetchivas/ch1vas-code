const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ch1vasDesktop', {
  isDesktop: true,
  pickFolder: () => ipcRenderer.invoke('ch1vas:pick-folder'),
  openFolder: () => ipcRenderer.invoke('ch1vas:open-folder'),
  saveFiles: (folder, files) => ipcRenderer.invoke('ch1vas:save-files', folder, files),
  openInBrowser: (html) => ipcRenderer.invoke('ch1vas:open-in-browser', { html }),
});

contextBridge.exposeInMainWorld('ch1vasUpdater', {
  state: () => ipcRenderer.invoke('ch1vas:update-state'),
  check: () => ipcRenderer.invoke('ch1vas:update-check'),
  download: () => ipcRenderer.invoke('ch1vas:update-download'),
  install: () => ipcRenderer.invoke('ch1vas:update-install'),
  onStatus: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const listener = (_event, status) => callback(status);
    ipcRenderer.on('ch1vas:update-status', listener);
    return () => ipcRenderer.removeListener('ch1vas:update-status', listener);
  },
});
