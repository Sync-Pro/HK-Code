import { useState } from 'react';
import { VscCode, VscTerminalPowershell, VscFile, VscSend, VscFolderOpened, VscGithub, VscArrowRight, VscLinkExternal } from 'react-icons/vsc';

interface LandingProps {
  onLaunch: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onLaunch }) => {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const features = [
    {
      icon: <VscSend className="text-2xl" />,
      title: 'AI Chat Interface',
      description: 'Chat with Codex and Claude Code agents in a beautiful, streaming interface with syntax highlighting.'
    },
    {
      icon: <VscFile className="text-2xl" />,
      title: 'File Explorer',
      description: 'Browse, create, and manage your project files with an intuitive tree view and context menus.'
    },
    {
      icon: <VscTerminalPowershell className="text-2xl" />,
      title: 'Terminal Integration',
      description: 'See real-time output from agent processes in a collapsible terminal panel.'
    },
    {
      icon: <VscFolderOpened className="text-2xl" />,
      title: 'Multi-Agent Support',
      description: 'Switch between Codex and Claude Code seamlessly. The app detects which agents are installed.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <VscCode className="text-2xl text-blue-600" />
            <span className="text-xl font-bold">T3Code</span>
          </div>
          <nav className="flex items-center gap-6">
            <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
            <a href="#download" className="text-gray-600 hover:text-blue-600 transition-colors">Download</a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              <VscGithub className="text-xl" />
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
            Now available for Windows
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            The best way to<br />
            <span className="text-blue-600">code with AI</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
            A modern desktop GUI for coding agents. Chat with AI, manage files, 
            and see real-time output — all in one beautiful interface.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onLaunch}
              className="group flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-600/25"
            >
              Launch App
              <VscArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="#features"
              className="px-8 py-4 border border-gray-200 rounded-lg font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Screenshot Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-900">
            <div className="flex items-center gap-2 px-4 py-3 bg-gray-800">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-4 text-gray-400 text-sm">T3Code — AI Coding Assistant</span>
            </div>
            <div className="relative">
              {/* Mock UI Preview */}
              <div className="flex h-[400px] bg-[#1e1e1e]">
                {/* Sidebar */}
                <div className="w-56 bg-[#252526] border-r border-[#3e3e42] p-3">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Explorer</div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-gray-400 text-sm px-2">
                      <span className="text-yellow-400">▸</span>
                      <span>src/</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-400 text-sm px-4">
                      <span>▸</span>
                      <span>components/</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-400 text-sm px-6">
                      <span>▸</span>
                      <span>App.tsx</span>
                    </div>
                  </div>
                </div>
                {/* Main Content */}
                <div className="flex-1 flex flex-col">
                  {/* Chat Area */}
                  <div className="flex-1 p-4 overflow-hidden">
                    {/* Agent Message */}
                    <div className="mb-4">
                      <div className="text-xs text-gray-500 mb-1">Agent</div>
                      <div className="bg-[#2d2d30] rounded-lg p-3 max-w-[80%]">
                        <p className="text-gray-300 text-sm">I can help you build amazing things! What would you like to create today?</p>
                      </div>
                    </div>
                    {/* User Message */}
                    <div className="flex justify-end mb-4">
                      <div className="bg-[#264f78] rounded-lg p-3 max-w-[80%]">
                        <p className="text-white text-sm">Create a new React component for a login form</p>
                      </div>
                    </div>
                    {/* Agent Response */}
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Agent</div>
                      <div className="bg-[#2d2d30] rounded-lg p-3 max-w-[90%]">
                        <p className="text-gray-300 text-sm mb-2">I'll create a login form component for you. Here's what I'll generate:</p>
                        <pre className="bg-[#1e1e1e] rounded p-3 text-sm overflow-x-auto">
                          <code className="text-[#ce9178]">{`function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  return (
    <form>
      <input 
        type="email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
    </form>
  );
}`}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                  {/* Input Area */}
                  <div className="border-t border-[#3e3e42] p-3 bg-[#252526]">
                    <div className="flex items-center gap-2">
                      <input 
                        type="text" 
                        placeholder="Type a message... (Ctrl+Enter to send)"
                        className="flex-1 bg-[#2d2d30] border border-[#3e3e42] rounded-lg px-4 py-2 text-sm text-gray-300 focus:outline-none focus:border-blue-500"
                      />
                      <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <VscSend />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything you need</h2>
            <p className="text-xl text-gray-500">
              A complete development environment powered by AI
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  hoveredFeature === index 
                    ? 'border-blue-600 shadow-lg shadow-blue-600/10' 
                    : 'border-gray-100 hover:border-gray-200 hover:shadow-lg'
                }`}
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-colors ${
                  hoveredFeature === index ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'
                }`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-24 px-6 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Get started today</h2>
          <p className="text-xl text-gray-400 mb-10">
            Download T3Code for free and start coding with AI agents
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onLaunch}
              className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all hover:scale-105"
            >
              <VscCode />
              Download for Windows
            </button>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Version 1.0.0 • Free and open source
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <VscCode className="text-blue-600" />
            <span className="font-semibold">T3Code</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-500">The best way to code with AI</span>
          </div>
          <div className="flex items-center gap-6">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-blue-600 transition-colors flex items-center gap-1"
            >
              <VscGithub className="text-lg" />
              GitHub
            </a>
            <a 
              href="https://discord.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-blue-600 transition-colors flex items-center gap-1"
            >
              <VscLinkExternal className="text-lg" />
              Community
            </a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-400">
          © 2024 T3Code. All rights reserved.
        </div>
      </footer>
    </div>
  );
};