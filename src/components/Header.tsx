import React from 'react';
import { useStore } from '../store';
import { VscCode, VscRobot, VscCheck, VscError, VscLoading } from 'react-icons/vsc';
import type { Agent } from '../types';

interface HeaderProps {
  onSettingsClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSettingsClick }) => {
  const { 
    selectedAgent, 
    setSelectedAgent, 
    agentStatus,
    codexInstalled,
    claudeInstalled,
  } = useStore();

  const handleAgentChange = async (agent: Agent) => {
    setSelectedAgent(agent);
    await window.electronAPI.setAgent(agent);
  };

  const getStatusIcon = () => {
    switch (agentStatus) {
      case 'ready':
        return <VscCheck className="text-success" />;
      case 'running':
        return <VscLoading className="text-accent animate-spin" />;
      case 'error':
        return <VscError className="text-error" />;
    }
  };

  const getStatusText = () => {
    switch (agentStatus) {
      case 'ready':
        return 'Ready';
      case 'running':
        return 'Running...';
      case 'error':
        return 'Error';
    }
  };

  return (
    <header className="h-12 bg-bg-secondary border-b border-border-color flex items-center justify-between px-4 select-none">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <VscCode className="text-accent text-xl" />
          <span className="font-semibold text-text-primary">T3Code</span>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedAgent}
            onChange={(e) => handleAgentChange(e.target.value as Agent)}
            className="bg-bg-tertiary text-text-primary border border-border-color rounded px-3 py-1.5 text-sm focus:outline-none focus:border-accent transition-all-150"
          >
            <option value="codex" disabled={!codexInstalled}>
              Codex {codexInstalled ? '' : '(not installed)'}
            </option>
            <option value="claude" disabled={!claudeInstalled}>
              Claude Code {claudeInstalled ? '' : '(not installed)'}
            </option>
          </select>
        </div>

        <div className="flex items-center gap-2 text-sm text-text-secondary">
          {getStatusIcon()}
          <span>{getStatusText()}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onSettingsClick}
          className="p-2 rounded hover:bg-bg-tertiary text-text-secondary hover:text-text-primary transition-all-150"
          title="Settings"
        >
          <VscRobot className="text-lg" />
        </button>
      </div>
    </header>
  );
};
