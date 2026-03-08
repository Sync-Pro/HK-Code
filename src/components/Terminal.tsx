import React, { useEffect, useRef } from 'react';
import { useStore } from '../store';
import { VscTrash, VscCopy, VscCheck, VscChevronDown, VscChevronUp } from 'react-icons/vsc';

export const Terminal: React.FC = () => {
  const { terminalOutput, appendTerminalOutput, clearTerminalOutput, terminalOpen, toggleTerminal } = useStore();
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    const unsubOutput = window.electronAPI.onAgentOutput((output) => {
      appendTerminalOutput(output);
    });

    return () => {
      unsubOutput();
    };
  }, [appendTerminalOutput]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalOutput]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(terminalOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`bg-bg-secondary border-t border-border-color flex flex-col transition-all-150 ${terminalOpen ? 'h-52' : 'h-10'}`}>
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border-color">
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTerminal}
            className="p-1 rounded hover:bg-bg-tertiary text-text-secondary hover:text-text-primary transition-all-150"
          >
            {terminalOpen ? <VscChevronDown className="text-sm" /> : <VscChevronUp className="text-sm" />}
          </button>
          <span className="text-xs font-semibold uppercase text-text-secondary tracking-wide">Terminal</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="p-1 rounded hover:bg-bg-tertiary text-text-secondary hover:text-text-primary transition-all-150"
            title="Copy output"
          >
            {copied ? <VscCheck className="text-sm" /> : <VscCopy className="text-sm" />}
          </button>
          <button
            onClick={clearTerminalOutput}
            className="p-1 rounded hover:bg-bg-tertiary text-text-secondary hover:text-text-primary transition-all-150"
            title="Clear output"
          >
            <VscTrash className="text-sm" />
          </button>
        </div>
      </div>

      {/* Output */}
      {terminalOpen && (
        <div className="flex-1 overflow-auto p-3 font-mono text-sm">
          <pre className="whitespace-pre-wrap text-text-primary">
            {terminalOutput || 'No output yet...'}
          </pre>
          <div ref={terminalEndRef} />
        </div>
      )}
    </div>
  );
};
