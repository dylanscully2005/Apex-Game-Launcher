require('dotenv').config(); 
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { autoUpdater } = require('electron-updater'); // Import updater framework

let mainWindow;

function createLauncherWindow() {
    mainWindow = new BrowserWindow({
        width: 1280,
        height: 720,
        resizable: true,
        backgroundColor: '#0b0c14',
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js')
        }
    });

    mainWindow.loadFile(path.join(__dirname, 'src', 'index.html'));
    mainWindow.setMenu(null); 
    
    mainWindow.webContents.openDevTools({ mode: 'detach' });

    // =========================================================
    // INITIALIZE AUTO-UPDATER LIFECYCLE HANDSHAKES
    // =========================================================
    
    // 1. Check the GitHub Repo for matching updates immediately on boot
    autoUpdater.checkForUpdatesAndNotify();

    // 2. Log status events to the console for easier debug tracking
    autoUpdater.on('checking-for-update', () => {
        console.log('Ecosystem Status: Querying update manifest...');
    });
    
    autoUpdater.on('update-available', (info) => {
        console.log(`Ecosystem Status: New version detected (${info.version}). Initiating download network streams...`);
    });
    
    autoUpdater.on('update-not-available', (info) => {
        console.log('Ecosystem Status: Launcher integrity verified. System up to date.');
    });

    // 3. When the installer is fully downloaded, prepare silent installation swap
    autoUpdater.on('update-downloaded', (info) => {
        console.log('Ecosystem Status: Update packet successfully buffered to local cache.');
        
        // This fires a native notification prompting the user, or forces the install when they close the app
        autoUpdater.quitAndInstall(false, true); 
    });

    autoUpdater.on('error', (err) => {
        console.error('Ecosystem Error: Auto-updater sync mapping failure:', err);
    });
}

ipcMain.on('launch-simulation', () => {
    console.log("Game launch requested (Locked: Coming Soon)");
});

app.whenReady().then(createLauncherWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});