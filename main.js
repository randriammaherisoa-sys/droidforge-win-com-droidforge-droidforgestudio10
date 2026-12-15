const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
function createWindow() {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    resizable: true,
    fullscreen: false,
    backgroundColor: '#0f172a',
    icon: path.join(__dirname, 'build', 'icon.ico'),
    title: "DroidForge Studio 1.0",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile(path.join(__dirname, 'www', 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
