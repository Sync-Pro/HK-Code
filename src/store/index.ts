import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Agent, AgentStatus, Message, FileItem } from '../types';

interface AppState {
  // Chat state
  messages: Message[];
  currentDir: string;
  selectedAgent: Agent;
  agentStatus: AgentStatus;
  terminalOutput: string;
  sidebarOpen: boolean;
  terminalOpen: boolean;
  codexInstalled: boolean;
  claudeInstalled: boolean;
  
  // File state
  files: FileItem[];
  selectedFile: string | null;
  fileContent: string;
  
  // Actions - Chat
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  clearMessages: () => void;
  setCurrentDir: (dir: string) => void;
  setSelectedAgent: (agent: Agent) => void;
  setAgentStatus: (status: AgentStatus) => void;
  appendTerminalOutput: (output: string) => void;
  clearTerminalOutput: () => void;
  toggleSidebar: () => void;
  toggleTerminal: () => void;
  setCodexInstalled: (installed: boolean) => void;
  setClaudeInstalled: (installed: boolean) => void;
  
  // Actions - Files
  setFiles: (files: FileItem[]) => void;
  toggleFolder: (path: string) => void;
  setSelectedFile: (path: string | null) => void;
  setFileContent: (content: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial state
      messages: [],
      currentDir: '',
      selectedAgent: 'codex',
      agentStatus: 'ready',
      terminalOutput: '',
      sidebarOpen: true,
      terminalOpen: true,
      codexInstalled: false,
      claudeInstalled: false,
      files: [],
      selectedFile: null,
      fileContent: '',
      
      // Chat actions
      addMessage: (message) => set((state) => ({
        messages: [...state.messages, {
          ...message,
          id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
          timestamp: Date.now()
        }]
      })),
      
      clearMessages: () => set({ messages: [] }),
      
      setCurrentDir: (dir) => set({ currentDir: dir }),
      
      setSelectedAgent: (agent) => set({ selectedAgent: agent }),
      
      setAgentStatus: (status) => set({ agentStatus: status }),
      
      appendTerminalOutput: (output) => set((state) => ({
        terminalOutput: state.terminalOutput + output
      })),
      
      clearTerminalOutput: () => set({ terminalOutput: '' }),
      
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      
      toggleTerminal: () => set((state) => ({ terminalOpen: !state.terminalOpen })),
      
      setCodexInstalled: (installed) => set({ codexInstalled: installed }),
      
      setClaudeInstalled: (installed) => set({ claudeInstalled: installed }),
      
      // File actions
      setFiles: (files) => set({ files }),
      
      toggleFolder: (path) => set((state) => {
        const toggleInTree = (items: FileItem[]): FileItem[] => {
          return items.map((item) => {
            if (item.path === path) {
              return { ...item, isOpen: !item.isOpen };
            }
            if (item.children) {
              return { ...item, children: toggleInTree(item.children) };
            }
            return item;
          });
        };
        return { files: toggleInTree(state.files) };
      }),
      
      setSelectedFile: (path) => set({ selectedFile: path }),
      
      setFileContent: (content) => set({ fileContent: content }),
    }),
    {
      name: 't3code-storage',
      partialize: (state) => ({
        currentDir: state.currentDir,
        selectedAgent: state.selectedAgent,
        sidebarOpen: state.sidebarOpen,
        terminalOpen: state.terminalOpen,
      }),
    }
  )
);
