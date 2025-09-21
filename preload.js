const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  savePhoto: (dataUrl, index) =>
    ipcRenderer.invoke("save-photo", { dataUrl, index }),
});
