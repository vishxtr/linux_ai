const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  sendToGroq: (message) => ipcRenderer.invoke('send-to-groq', message),
  executeAction: (actionData) => ipcRenderer.invoke('execute-action', actionData),
  getAutomations: () => ipcRenderer.invoke('get-automations'),
  getLogs: (limit) => ipcRenderer.invoke('get-logs', limit),
  storeApiKey: (apiKey) => ipcRenderer.invoke('store-api-key', apiKey),
  getApiKey: () => ipcRenderer.invoke('get-api-key')
});
