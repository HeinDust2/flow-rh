const { app, BrowserWindow } = require('electron');
const path = require('path');
const { registrarHandlers } = require('./ipcHandlers');

let mainWindow;

function carregarTela(arquivoHtml) {
  mainWindow.loadFile(path.join(__dirname, '../views', arquivoHtml));
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 950,
    height: 680,
    webPreferences: {
      preload: path.join(__dirname, '../preload/preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  registrarHandlers(mainWindow, carregarTela);
  carregarTela('login.html'); // Inicia sempre no Login
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
