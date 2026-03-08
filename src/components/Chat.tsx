import { useState, useRef, useEffect } from 'react';
import { useStore } from '../store';
import { VscSend, VscTrash, VscCopy, VscCheck } from 'react-icons/vsc';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-markdown';

export const Chat: React.FC = () => {
  const { messages, addMessage, clearMessages, agentStatus } = useStore();
  const [input, setInput] = useState('');
  const [streamingContent, setStreamingContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent]);

  useEffect(() => {
    const unsubStatus = window.electronAPI.onAgentStatus((status) => {
      if (status === 'ready' && streamingContent) {
        if (streamingContent.trim()) {
          addMessage({ type: 'agent', content: streamingContent });
        }
        setStreamingContent('');
      }
    });

    const unsubMessage = window.electronAPI.onAgentMessage((message) => {
      if (message.type === 'agent') {
        setStreamingContent((prev) => prev + message.content);
      }
    });

    return () => {
      unsubStatus();
      unsubMessage();
    };
  }, [streamingContent, addMessage]);

  const handleSend = async () => {
    if (!input.trim() || agentStatus === 'running') return;

    const userMessage = input.trim();
    setInput('');
    addMessage({ type: 'user', content: userMessage });
    
    await window.electronAPI.sendMessage(userMessage);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    clearMessages();
    setStreamingContent('');
  };

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const highlightCode = (code: string, language: string) => {
    const lang = language.toLowerCase();
    const grammar = Prism.languages[lang];
    if (grammar) {
      return Prism.highlight(code, grammar, lang);
    }
    return code;
  };

  const renderContent = (content: string) => {
    const parts: React.ReactNode[] = [];
    const lines = content.split('\n');
    
    let inCodeBlock = false;
    let codeLanguage = '';
    let codeContent = '';
    let key = 0;

    for (const line of lines) {
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          parts.push(
            <div key={key++} className="relative group my-2 rounded bg-bg-primary overflow-hidden">
              <div className="flex items-center justify-between px-3 py-1 bg-bg-tertiary border-b border-border-color">
                <span className="text-xs text-text-secondary">{codeLanguage || 'text'}</span>
                <button
                  onClick={() => copyToClipboard(codeContent, `code-${key}`)}
                  className="p-1 rounded hover:bg-bg-secondary text-text-secondary hover:text-text-primary transition-all-150"
                >
                  {copiedId === `code-${key}` ? <VscCheck className="text-sm" /> : <VscCopy className="text-sm" />}
                </button>
              </div>
              <pre className="p-3 overflow-x-auto">
                <code 
                  className={`language-${codeLanguage}`}
                  dangerouslySetInnerHTML={{ __html: highlightCode(codeContent, codeLanguage) }}
                />
              </pre>
            </div>
          );
          codeContent = '';
          inCodeBlock = false;
        } else {
          codeLanguage = line.slice(3).trim();
          inCodeBlock = true;
        }
      } else if (inCodeBlock) {
        codeContent += (codeContent ? '\n' : '') + line;
      } else {
        parts.push(<span key={key++} className="block">{line || '\u00A0'}</span>);
      }
    }

    return parts;
  };

  return (
    <div className="h-full flex flex-col bg-bg-primary">
      {/* Messages */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.length === 0 && !streamingContent && (
          <div className="h-full flex flex-col items-center justify-center text-text-secondary">
            <div className="text-6xl mb-4">🤖</div>
            <p className="text-lg mb-2">Welcome to T3Code</p>
            <p className="text-sm">Send a message to start coding with AI agents</p>
            <p className="text-xs mt-4">Press Ctrl+Enter to send</p>
          </div>
        )}
        
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.type === 'user'
                  ? 'bg-user-message text-text-primary'
                  : 'bg-agent-message text-text-primary'
              }`}
            >
              <div className="text-xs text-text-secondary mb-1">
                {message.type === 'user' ? 'You' : 'Agent'}
              </div>
              <div className="text-sm whitespace-pre-wrap break-words">
                {renderContent(message.content)}
              </div>
              <div className="text-xs text-text-secondary mt-1">
                {new Date(message.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        
        {streamingContent && (
          <div className="flex justify-start">
            <div className="bg-agent-message rounded-lg p-3 max-w-[80%]">
              <div className="text-xs text-text-secondary mb-1">Agent</div>
              <div className="text-sm whitespace-pre-wrap break-words">
                {renderContent(streamingContent)}
                <span className="inline-block w-2 h-4 bg-accent animate-pulse ml-1" />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-border-color p-3 bg-bg-secondary">
        <div className="flex items-end gap-2">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message... (Ctrl+Enter to send)"
            className="flex-1 bg-bg-tertiary border border-border-color rounded-lg px-4 py-3 text-sm text-text-primary resize-none focus:outline-none focus:border-accent transition-all-150"
            rows={2}
            disabled={agentStatus === 'running'}
          />
          <div className="flex flex-col gap-2">
            <button
              onClick={handleSend}
              disabled={!input.trim() || agentStatus === 'running'}
              className={`p-3 rounded-lg transition-all-150 ${
                input.trim() && agentStatus !== 'running'
                  ? 'bg-accent text-white hover:bg-accent-hover'
                  : 'bg-bg-tertiary text-text-secondary cursor-not-allowed'
              }`}
            >
              <VscSend className="text-lg" />
            </button>
            <button
              onClick={handleClear}
              className="p-3 rounded-lg bg-bg-tertiary text-text-secondary hover:text-error transition-all-150"
              title="Clear chat"
            >
              <VscTrash className="text-lg" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
