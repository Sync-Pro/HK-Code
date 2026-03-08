import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { FileTree } from './components/FileTree';
import { Chat } from './components/Chat';
import { Terminal } from './components/Terminal';
import { Landing } from './components/Landing';
import { useStore } from './store';
import { VscFolderOpened } from 'react-icons/vsc';

function App() {
  const { 
    sidebarOpen, 
    toggleSidebar, 
    setCurrentDir, 
    setCodexInstalled, 
    setClaudeInstalled,
    currentDir
  } = useStore();
  const [showSettings, setShowSettings] = useState(false);
  const [showLanding, setShowLanding] = useState(true);

  useEffect(() => {
    const init = async () => {
      // Check if agents are installed
      const codexStatus = await window.electronAPI.checkAgent('codex');
      const claudeStatus = await window.electronAPI.checkAgent('claude');
      setCodexInstalled(codexStatus.installed);
      setClaudeInstalled(claudeStatus.installed);

      // Get current directory or prompt for one
      const codexDir = await window.electronAPI.getCurrentDir();
      if (codexDir) {
        setCurrentDir(codexDir);
      } else {
        const selectedDir = await window.electronAPI.getDirectory();
        if (selectedDir) {
          setCurrentDir(selectedDir);
        } else {
          // Use home directory as fallback
          const homeDir = process.env.HOME || process.env.USERPROFILE || '.';
          setCurrentDir(homeDir);
        }
      }
    };

    init();

    // Keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        toggleSidebar();
      }
      if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        useStore.getState().toggleTerminal();
      }
      if (e.ctrlKey && e.key === 'l') {
        e.preventDefault();
        useStore.getState().clearMessages();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectDirectory = async () => {
    const dir = await window.electronAPI.getDirectory();
    if (dir) {
      setCurrentDir(dir);
    }
  };

  const handleLaunch = () => {
    setShowLanding(false);
  };

  if (showLanding) {
    return <Landing onLaunch={handleLaunch} />;
  }

  return (
    <div className="h-screen flex flex-col bg-bg-primary">
      <Header onSettingsClick={() => setShowSettings(true)} />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        {sidebarOpen && (
          <div className="w-64 border-r border-border-color flex-shrink-0">
            <FileTree />
          </div>
        )}
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {currentDir ? (
            <>
              <div className="flex-1 overflow-hidden">
                <Chat />
              </div>
              <Terminal />
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-text-secondary">
              <VscFolderOpened className="text-6xl mb-4 text-accent" />
              <p className="text-lg mb-2">No folder open</p>
              <p className="text-sm mb-4">Select a folder to start coding</p>
              <button
                onClick={handleSelectDirectory}
                className="px-4 py-2 bg-accent text-white rounded hover:bg-accent-hover transition-all-150"
              >
                Open Folder
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-bg-secondary border border-border-color rounded-lg p-6 w-96 shadow-xl">
            <h2 className="text-lg font-semibold text-text-primary mb-4">Settings</h2>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm text-text-secondary">Working Directory</label>
                <div className="flex gap-2 mt-1">
                  <input
                    type="text"
                    value={currentDir}
                    readOnly
                    className="flex-1 bg-bg-tertiary border border-border-color rounded px-3 py-2 text-sm text-text-primary"
                  />
                  <button
                    onClick={handleSelectDirectory}
                    className="px-3 py-2 bg-accent text-white rounded hover:bg-accent-hover text-sm"
                  >
                    Browse
                  </button>
                </div>
              </div>

              <div className="border-t border-border-color pt-4">
                <h3 className="text-sm font-semibold text-text-primary mb-2">Keyboard Shortcuts</h3>
                <div className="space-y-1 text-sm text-text-secondary">
                  <div className="flex justify-between"><span>Toggle Sidebar</span><kbd className="bg-bg-tertiary px-2 rounded">Ctrl+S</kbd></div>
                  <div className="flex justify-between"><span>Toggle Terminal</span><kbd className="bg-bg-tertiary px-2 rounded">Ctrl+`</kbd></div>
                  <div className="flex justify-between"><span>Clear Chat</span><kbd className="bg-bg-tertiary px-2 rounded">Ctrl+L</kbd></div>
                  <div className="flex justify-between"><span>Send Message</span><kbd className="bg-bg-tertiary px-2 rounded">Ctrl+Enter</kbd></div>
                </div>
              </div>

              <div className="border-t border-border-color pt-4">
                <h3 className="text-sm font-semibold text-text-primary mb-2">About</h3>
                <p className="text-sm text-text-secondary">T3Code v1.0.0</p>
                <p className="text-xs text-text-secondary mt-1">A minimal GUI for coding agents</p>
              </div>
            </div>

            <button
              onClick={() => setShowSettings(false)}
              className="w-full mt-6 px-4 py-2 bg-bg-tertiary text-text-primary rounded hover:bg-border-color transition-all-150"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
