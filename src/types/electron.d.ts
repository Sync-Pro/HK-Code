export type FileItem = {
  name: string;
  path: string;
  type: 'file' | 'directory';
  children?: FileItem[];
  size?: number;
};

export type AgentStatus = 'ready' | 'running' | 'error';

export interface ElectronAPI {
  checkAgent: (agent: string) => Promise<{ installed: boolean; path?: string; version?: string }>;
  getDirectory: () => Promise<string | null>;
  readDirectory: (dirPath?: string) => Promise<FileItem[]>;
  getCurrentDir: () => Promise<string>;
  sendMessage: (message: string) => Promise<void>;
  setAgent: (agent: string) => Promise<boolean>;
  stopAgent: () => Promise<boolean>;
  readFile: (filePath: string) => Promise<{ success: boolean; content?: string; error?: string }>;
  createFile: (filePath: string) => Promise<{ success: boolean; error?: string }>;
  createDirectory: (dirPath: string) => Promise<{ success: boolean; error?: string }>;
  deleteItem: (itemPath: string) => Promise<{ success: boolean; error?: string }>;
  openExternal: (url: string) => Promise<void>;
  onAgentStatus: (callback: (status: AgentStatus) => void) => () => void;
  onAgentOutput: (callback: (output: string) => void) => () => void;
  onAgentMessage: (callback: (message: { type: string; content: string }) => void) => () => void;
  onAgentError: (callback: (error: string) => void) => () => void;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

export {};