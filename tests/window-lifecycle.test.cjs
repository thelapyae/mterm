const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const { EventEmitter } = require('node:events');

function setup() {
    const ipcMain = new EventEmitter();
    const app = new EventEmitter();
    let quitCalls = 0;
    let windows = [];
    const ptys = [];
    app.quit = () => { quitCalls++; };
    app.whenReady = () => ({ then() {} });
    class Window extends EventEmitter {
        constructor() {
            super();
            this.id = windows.length + 1;
            this.webContents = { send() {} };
            windows.push(this);
        }
        loadFile() {}
        isDestroyed() { return !windows.includes(this); }
        close() {
            if (this.isDestroyed()) return;
            windows = windows.filter(w => w !== this);
            this.emit('closed');
            if (!windows.length) app.emit('window-all-closed');
        }
        static getAllWindows() { return windows; }
        static fromWebContents(sender) { return windows.find(w => w.webContents === sender); }
    }
    const context = {
        require(name) {
            if (name === 'electron') return { app, BrowserWindow: Window, ipcMain, dialog: {}, Menu: {} };
            if (name === 'electron-updater') return { autoUpdater: {} };
            if (name === 'node-pty') return { spawn() {
                const pty = {
                    killed: false,
                    onData() {},
                    onExit(fn) { this.exit = fn; },
                    kill() { this.killed = true; this.exit(); }
                };
                ptys.push(pty);
                return pty;
            } };
            return require(name);
        },
        process: { platform: 'darwin', env: process.env },
        console,
        __dirname: path.join(__dirname, '..')
    };
    vm.createContext(context);
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../main.js'), 'utf8'), context);
    return {
        create() {
            const win = vm.runInContext('createWindow()', context);
            ipcMain.emit('spawn-pty', { sender: win.webContents }, { cols: 80, rows: 24 });
            return win;
        },
        ptys,
        get quitCalls() { return quitCalls; }
    };
}

for (const target of [0, 1]) {
    for (const delayed of [false, true]) {
        test(`closing window ${target + 1} preserves other session (${delayed ? 'delayed' : 'synchronous'} PTY exit)`, () => {
            const harness = setup();
            const windows = [harness.create(), harness.create()];
            if (delayed) harness.ptys[target].kill = function () { this.killed = true; };
            windows[target].close();
            if (delayed) harness.ptys[target].exit();
            assert.equal(harness.quitCalls, 0);
            assert.equal(windows[1 - target].isDestroyed(), false);
            assert.equal(harness.ptys[1 - target].killed, false);
        });
    }
}

test('shell exit closes only its own window', () => {
    const harness = setup();
    const first = harness.create();
    const second = harness.create();
    harness.ptys[0].exit();
    assert.equal(first.isDestroyed(), true);
    assert.equal(second.isDestroyed(), false);
    assert.equal(harness.quitCalls, 0);
});

test('closing the final macOS window leaves the app running', () => {
    const harness = setup();
    harness.create().close();
    assert.equal(harness.quitCalls, 0);
});
