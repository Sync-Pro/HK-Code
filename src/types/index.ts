export type Agent = 'codex' | 'claude';

export type AgentStatus = 'ready' | 'running' | 'error';

export interface FileItem {
  name: string;
  path: string;
  type: 'file' | 'directory';
  children?: FileItem[];
  size?: number;
  isOpen?: boolean;
}

export interface Message {
  id: string;
  type: 'user' | 'agent' | 'system';
  content: string;
  timestamp: number;
}

export interface ChatState {
  messages: Message[];
  currentDir: string;
  selectedAgent: Agent;
  agentStatus: AgentStatus;
  terminalOutput: string;
  sidebarOpen: boolean;
  terminalOpen: boolean;
  codexInstalled: boolean;
  claudeInstalled: boolean;
}

export interface FileState {
  files: FileItem[];
  selectedFile: string | null;
  loading: boolean;
}
