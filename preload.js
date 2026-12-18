const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('widgetAPI', {
  moveBy: (dx, dy) => ipcRenderer.send('move-widget-by', dx, dy)
});