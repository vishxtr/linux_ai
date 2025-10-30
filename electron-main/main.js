const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { initDatabase, addAutomation, getAutomations, addLog, getLogs } = require('./database');
const { sendToGroq } = require('./groqClient');
const { executeAction } = require('./actionRunner');
const { storeApiKey, getApiKey } = require('./secureStorage');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#1a1625',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  // Load the app
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  initDatabase();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers
ipcMain.handle('send-to-groq', async (event, userMessage) => {
  try {
    const apiKey = await getApiKey();
    if (!apiKey) {
      return { error: 'API key not configured. Please set it in Settings.' };
    }
    const response = await sendToGroq(userMessage, apiKey);
    return response;
  } catch (error) {
    return { error: error.message };
  }
});

ipcMain.handle('execute-action', async (event, actionData) => {
  try {
    const result = await executeAction(actionData);
    
    // Log the action
    await addLog({
      action: actionData.action,
      params: JSON.stringify(actionData.params),
      result: JSON.stringify(result),
      status: result.success ? 'success' : 'failed'
    });
    
    // If it's a scheduled task, save it
    if (actionData.action === 'create_cron') {
      await addAutomation({
        name: actionData.params.name,
        action: actionData.action,
        params: JSON.stringify(actionData.params),
        schedule: actionData.params.cron_spec
      });
    }
    
    return result;
  } catch (error) {
    await addLog({
      action: actionData.action,
      params: JSON.stringify(actionData.params),
      result: error.message,
      status: 'failed'
    });
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-automations', async () => {
  try {
    return await getAutomations();
  } catch (error) {
    return { error: error.message };
  }
});

ipcMain.handle('get-logs', async (event, limit = 50) => {
  try {
    return await getLogs(limit);
  } catch (error) {
    return { error: error.message };
  }
});

ipcMain.handle('store-api-key', async (event, apiKey) => {
  try {
    await storeApiKey(apiKey);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-api-key', async () => {
  try {
    const apiKey = await getApiKey();
    return apiKey || '';
  } catch (error) {
    return '';
  }
});
