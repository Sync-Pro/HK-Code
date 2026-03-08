import { contextBridge, ipcRenderer } from 'electron';

export type FileItem = {
  name: string;
  path: string;
  type: 'file' | 'directory';
  children?: FileItem[];
  size?: number;
};

export type AgentStatus = 'ready' | 'running' | 'error';

const electronAPI = {
  checkAgent: (agent: string) => ipcRenderer.invoke('check-agent', agent),
  getDirectory: () => ipcRenderer.invoke('get-directory'),
  readDirectory: (dirPath?: string) => ipcRenderer.invoke('read-directory', dirPath),
  getCurrentDir: () => ipcRenderer.invoke('get-current-dir'),
  sendMessage: (message: string) => ipcRenderer.invoke('send-message', message),
  setAgent: (agent: string) => ipcRenderer.invoke('set-agent', agent),
  stopAgent: () => ipcRenderer.invoke('stop-agent'),
  readFile: (filePath: string) => ipcRenderer.invoke('read-file', filePath),
  createFile: (filePath: string) => ipcRenderer.invoke('create-file', filePath),
  createDirectory: (dirPath: string) => ipcRenderer.invoke('create-directory', dirPath),
  deleteItem: (itemPath: string) => ipcRenderer.invoke('delete-item', itemPath),
  openExternal: (url: string) => ipcRenderer.invoke('open-external', url),
  
  // Event listeners
  onAgentStatus: (callback: (status: AgentStatus) => void) => {
    const handler = (_event: any, status: AgentStatus) => callback(status);
    ipcRenderer.on('agent-status', handler);
    return () => ipcRenderer.removeListener('agent-status', handler);
  },
  onAgentOutput: (callback: (output: string) => void) => {
    const handler = (_event: any, output: string) => callback(output);
    ipcRenderer.on('agent-output', handler);
    return () => ipcRenderer.removeListener('agent-output', handler);
  },
  onAgentMessage: (callback: (message: { type: string; content: string }) => void) => {
    const handler = (_event: any, message: { type: string; content: string }) => callback(message);
    ipcRenderer.on('agent-message', handler);
    return () => ipcRenderer.removeListener('agent-message', handler);
  },
  onAgentError: (callback: (error: string) => void) => {
    const handler = (_event: any, error: string) => callback(error);
    ipcRenderer.on('agent-error', handler);
    return () => ipcRenderer.removeListener('agent-error', handler);
  },
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);

declare global {
  interface Window {
    electronAPI: typeof electronAPI;
  }
}
