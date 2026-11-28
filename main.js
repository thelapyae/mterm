const { app, BrowserWindow, ipcMain, dialog, Menu } = require('electron');
const { autoUpdater } = require('electron-updater');
const pty = require('node-pty');
const path = require('path');
const os = require('os');
const fs = require('fs');

app.name = 'mterm';
if (process.platform === 'darwin' && !app.isPackaged) {
    try {
        app.dock.setIcon(path.join(__dirname, 'build/icon.png'));
    } catch (e) {}
}

// Manage multiple windows and their PTYs
const windows = new Map(); // Map<WindowID, { window, pty }>

function installCliHelper() {
    try {
        const source = path.join(__dirname, 'assets', 'bin', 'mterm-cli.sh');
        if (!fs.existsSync(source)) return;

        const binDir = path.join(os.homedir(), '.mterm', 'bin');
        const target = path.join(binDir, 'mterm');
        fs.mkdirSync(binDir, { recursive: true });

        const next = fs.readFileSync(source, 'utf8');
        const prev = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : null;
        if (prev !== next) {
            fs.writeFileSync(target, next, { mode: 0o755 });
        } else {
            fs.chmodSync(target, 0o755);
        }
    } catch (err) {
        console.error('Failed to install CLI helper:', err);
    }
}

function createWindow() {
    let win = new BrowserWindow({
        width: 920,
        height: 640,
        transparent: true,
        vibrancy: 'fullscreen-ui', // macOS blur effect
        titleBarStyle: 'hidden', // "Buttonless" feel (traffic lights only)
        show: false, // Start hidden to avoid flicker
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
        }
    });

    const windowId = win.id;
    windows.set(windowId, { window: win, pty: null });

    win.loadFile('renderer/index.html');

    win.once('ready-to-show', () => {
        win.show();
        win.focus();
    });

    win.on('closed', () => {
        const entry = windows.get(windowId);
        if (entry && entry.pty) {
            try { entry.pty.kill(); } catch (e) {}
        }
        windows.delete(windowId);
    });

    return win;
}

// IPC Handlers
ipcMain.on('spawn-pty', (event, size) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win) return;
    
    const entry = windows.get(win.id);
    if (!entry || entry.pty) return; // Already spawned or window gone

    const cols = (size && size.cols) || 120;
    const rows = (size && size.rows) || 40;
    
    const shell = os.platform() === 'win32' 
        ? 'powershell.exe' 
        : (process.env.SHELL || (os.platform() === 'darwin' ? '/bin/zsh' : '/bin/bash'));

    const args = shell.includes('powershell') ? [] : ['-i'];
    const cwd = os.homedir();

    try {
        const ptyProcess = pty.spawn(shell, args, {
            name: 'xterm-256color',
            cols: cols,
            rows: rows,
            cwd: cwd,
            env: {
                ...process.env,
                PATH: `${path.join(os.homedir(), '.mterm/bin')}:${process.env.PATH}`,
                TERM: 'xterm-256color',
                COLORTERM: 'truecolor',
                LANG: 'en_US.UTF-8', 
            }
        });

        entry.pty = ptyProcess;

        ptyProcess.onData(data => {
            if (!win.isDestroyed()) {
                win.webContents.send('pty-output', data);
            }
        });

        ptyProcess.onExit(() => {
            const currentEntry = windows.get(win.id);
            if (currentEntry) {
                currentEntry.pty = null;
            }

            // A PTY belongs only to its own window. Its exit may also be
            // triggered by that window being destroyed; never quit other sessions.
            if (!win.isDestroyed()) {
                win.close();
            }
        });
    } catch (err) {
        console.error('Failed to spawn PTY:', err);
    }
});

ipcMain.on('pty-input', (event, data) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    const entry = win ? windows.get(win.id) : null;
    if (entry && entry.pty) {
        entry.pty.write(data);
    }
});

ipcMain.on('pty-resize', (event, { cols, rows }) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    const entry = win ? windows.get(win.id) : null;
    if (entry && entry.pty) {
        entry.pty.resize(cols, rows);
    }
});

ipcMain.on('renderer-log', (_, msg) => {
    console.log('\x1b[36m[Renderer]\x1b[0m', msg);
});

function checkUpdates() {
    autoUpdater.autoDownload = true;
    autoUpdater.autoInstallOnAppQuit = true;

    autoUpdater.on('update-available', (info) => {
        console.log('Update available:', info.version);
    });

    autoUpdater.on('update-downloaded', (info) => {
        dialog.showMessageBox({
            type: 'info',
            title: 'Update Ready',
            message: `Version ${info.version} has been downloaded and is ready to install.`,
            buttons: ['Restart now', 'Later']
        }).then((result) => {
            if (result.response === 0) {
                autoUpdater.quitAndInstall();
            }
        });
    });

    autoUpdater.on('error', (err) => {
        console.error('Updater error:', err);
    });

    autoUpdater.checkForUpdatesAndNotify();
}

function setupMenu() {
    const template = [
        ...(process.platform === 'darwin' ? [{
            label: app.name,
            submenu: [
                { role: 'about' },
                { type: 'separator' },
                { role: 'services' },
                { type: 'separator' },
                { role: 'hide' },
                { role: 'hideOthers' },
                { role: 'unhide' },
                { type: 'separator' },
                { role: 'quit' }
            ]
        }] : []),
        {
            label: 'File',
            submenu: [
                {
                    label: 'New Window',
                    accelerator: 'CmdOrCtrl+T',
                    click: () => createWindow()
                },
                { type: 'separator' },
                process.platform === 'darwin' ? { role: 'close' } : { role: 'quit' }
            ]
        },
        {
            label: 'Edit',
            submenu: [
                { role: 'undo' },
                { role: 'redo' },
                { type: 'separator' },
                { role: 'cut' },
                { role: 'copy' },
                { role: 'paste' },
                { role: 'selectAll' }
            ]
        },
        {
            label: 'View',
            submenu: [
                { role: 'reload' },
                { role: 'forceReload' },
                { role: 'toggleDevTools' },
                { type: 'separator' },
                { role: 'resetZoom' },
                { role: 'zoomIn' },
                { role: 'zoomOut' },
                { type: 'separator' },
                { role: 'togglefullscreen' }
            ]
        },
        {
            label: 'Window',
            submenu: [
                { role: 'minimize' },
                { role: 'zoom' },
                ...(process.platform === 'darwin' ? [
                    { type: 'separator' },
                    { role: 'front' },
                    { type: 'separator' },
                    { role: 'window' }
                ] : [
                    { role: 'close' }
                ])
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}

app.whenReady().then(() => {
    installCliHelper();
    createWindow();
    setupMenu();
    checkUpdates();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});
