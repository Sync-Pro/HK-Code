import { app, BrowserWindow, ipcMain, dialog, shell } from 'electron';
import { spawn, ChildProcess } from 'child_process';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { readdirSync, statSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'fs';
import log from 'electron-log';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

log.initialize();
log.transports.file.level = 'info';
log.info('Application starting...');

let mainWindow: BrowserWindow | null = null;
let agentProcess: ChildProcess | null = null;
let currentAgent: string = 'codex';
let currentWorkingDir: string = process.cwd();

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#1e1e1e',
    webPreferences: {
      preload: join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    frame: true,
    show: false,
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
    log.info('Window ready to show');
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
    if (agentProcess) {
      agentProcess.kill();
      agentProcess = null;
    }
  });
}

app.whenReady().then(() => {
  log.info('App ready');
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

// Check if agent CLI is installed
function checkAgentInstalled(agent: string): { installed: boolean; path?: string; version?: string } {
  const commands = {
    codex: 'codex',
    claude: 'claude'
  };
  
  const cmd = commands[agent as keyof typeof commands];
  if (!cmd) return { installed: false };

  try {
    const proc = spawn(cmd, ['--version'], { shell: true });
    let version = '';
    
    proc.stdout?.on('data', (data) => {
      version += data.toString();
    });
    
    // Simple check - if process starts without error, it's installed
    return { installed: true, version: version.trim() };
  } catch {
    return { installed: false };
  }
}

// Read directory structure
function readDirRecursive(dirPath: string, relativeTo: string): any[] {
  const items: any[] = [];
  
  try {
    const entries = readdirSync(dirPath);
    
    for (const entry of entries) {
      if (entry.startsWith('.') && entry !== '.gitignore') continue;
      
      const fullPath = join(dirPath, entry);
      const relativePath = fullPath.replace(relativeTo, '').replace(/^[\\/]/, '');
      
      try {
        const stat = statSync(fullPath);
        
        if (stat.isDirectory()) {
          items.push({
            name: entry,
            path: relativePath,
            type: 'directory',
            children: readDirRecursive(fullPath, relativeTo).slice(0, 50) // Limit depth
          });
        } else {
          items.push({
            name: entry,
            path: relativePath,
            type: 'file',
            size: stat.size
          });
        }
      } catch (e) {
        // Skip inaccessible files
      }
    }
  } catch (e) {
    log.error('Error reading directory:', e);
  }
  
  return items.sort((a, b) => {
    if (a.type === b.type) return a.name.localeCompare(b.name);
    return a.type === 'directory' ? -1 : 1;
  });
}

// Start agent process
function startAgent(agent: string, message: string): void {
  if (agentProcess) {
    agentProcess.kill();
    agentProcess = null;
  }

  const commands: Record<string, { cmd: string; args: string[] }> = {
    codex: { cmd: 'codex', args: ['--yes'] },
    claude: { cmd: 'claude', args: [] }
  };

  const config = commands[agent];
  if (!config) {
    mainWindow?.webContents.send('agent-error', 'Unknown agent');
    return;
  }

  try {
    agentProcess = spawn(config.cmd, config.args, {
      cwd: currentWorkingDir,
      shell: true,
      stdio: ['pipe', 'pipe', 'pipe']
    });

    mainWindow?.webContents.send('agent-status', 'running');

    agentProcess.stdout?.on('data', (data) => {
      const text = data.toString();
      mainWindow?.webContents.send('agent-output', text);
      mainWindow?.webContents.send('agent-message', { type: 'agent', content: text });
    });

    agentProcess.stderr?.on('data', (data) => {
      const text = data.toString();
      mainWindow?.webContents.send('agent-output', text);
    });

    agentProcess.on('close', (code) => {
      mainWindow?.webContents.send('agent-status', 'ready');
      mainWindow?.webContents.send('agent-output', `\n[Process exited with code ${code}]\n`);
      agentProcess = null;
    });

    agentProcess.on('error', (err) => {
      mainWindow?.webContents.send('agent-error', err.message);
      mainWindow?.webContents.send('agent-status', 'error');
    });

    // Send message to agent
    if (agentProcess.stdin) {
      agentProcess.stdin.write(message + '\n');
    }
  } catch (err: any) {
    mainWindow?.webContents.send('agent-error', err.message);
    mainWindow?.webContents.send('agent-status', 'error');
  }
}

// IPC Handlers
ipcMain.handle('check-agent', (_event, agent: string) => {
  return checkAgentInstalled(agent);
});

ipcMain.handle('get-directory', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    properties: ['openDirectory']
  });
  
  if (!result.canceled && result.filePaths[0]) {
    currentWorkingDir = result.filePaths[0];
    return currentWorkingDir;
  }
  return null;
});

ipcMain.handle('read-directory', (_event, dirPath?: string) => {
  const targetPath = dirPath || currentWorkingDir;
  return readDirRecursive(targetPath, targetPath);
});

ipcMain.handle('get-current-dir', () => {
  return currentWorkingDir;
});

ipcMain.handle('send-message', (_event, message: string) => {
  startAgent(currentAgent, message);
});

ipcMain.handle('set-agent', (_event, agent: string) => {
  currentAgent = agent;
  if (agentProcess) {
    agentProcess.kill();
    agentProcess = null;
  }
  return true;
});

ipcMain.handle('stop-agent', () => {
  if (agentProcess) {
    agentProcess.kill();
    agentProcess = null;
    mainWindow?.webContents.send('agent-status', 'ready');
  }
  return true;
});

ipcMain.handle('read-file', async (_event, filePath: string) => {
  try {
    const fullPath = join(currentWorkingDir, filePath);
    const content = readFileSync(fullPath, 'utf-8');
    return { success: true, content };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('create-file', async (_event, filePath: string) => {
  try {
    const fullPath = join(currentWorkingDir, filePath);
    writeFileSync(fullPath, '');
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('create-directory', async (_event, dirPath: string) => {
  try {
    const fullPath = join(currentWorkingDir, dirPath);
    mkdirSync(fullPath, { recursive: true });
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('delete-item', async (_event, itemPath: string) => {
  try {
    const fullPath = join(currentWorkingDir, itemPath);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      rmSync(fullPath, { recursive: true });
    } else {
      rmSync(fullPath);
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
});

ipcMain.handle('open-external', (_event, url: string) => {
  shell.openExternal(url);
});

log.info('IPC handlers registered');
