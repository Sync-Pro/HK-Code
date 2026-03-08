# T3 Code Clone - Specification Document

## Project Overview

**Project Name**: T3Code (T3 Code Clone)  
**Type**: Desktop Application (Electron)  
**Core Functionality**: A minimal web GUI for coding agents (Codex & Claude Code) with chat interface, file tree, and terminal output.  
**Target Users**: Developers who want a GUI interface for AI coding agents

## Tech Stack

- **Framework**: Electron + React + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Process Management**: Node.js child_process for spawning agent CLIs
- **IPC**: stdio communication with agent processes

## UI/UX Specification

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  Header (Agent Selector + Status)                               │
├──────────────┬──────────────────────────────────────────────────┤
│              │                                                  │
│   File Tree  │              Chat Interface                      │
│   (250px)    │         (Message List + Input)                   │
│              │                                                  │
│              │                                                  │
│              ├──────────────────────────────────────────────────┤
│              │              Terminal Output Panel               │
│              │              ( collapsible, 200px )              │
└──────────────┴──────────────────────────────────────────────────┘
```

- **Header**: 48px height, fixed top
- **Sidebar (File Tree)**: 250px width, collapsible
- **Main Area**: Flexible width
  - Chat: Flexible height (min 60%)
  - Terminal Panel: 200px, collapsible with toggle

### Visual Design

**Color Palette (Dark Theme - VS Code inspired)**:
- `--bg-primary`: #1e1e1e (main background)
- `--bg-secondary`: #252526 (sidebar, panels)
- `--bg-tertiary`: #2d2d30 (input areas, hover states)
- `--border`: #3e3e42 (borders)
- `--text-primary`: #cccccc (main text)
- `--text-secondary`: #858585 (muted text)
- `--accent`: #007acc (primary accent - blue)
- `--accent-hover`: #1a8ad4 (accent hover)
- `--success`: #4ec9b0 (success states)
- `--error`: #f14c4c (error states)
- `--warning`: #cca700 (warning states)
- `--user-message`: #264f78 (user message bg)
- `--agent-message`: #2d2d30 (agent message bg)

**Typography**:
- Font Family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace
- Font Size: 14px (body), 12px (small), 16px (headings)
- Line Height: 1.5

**Spacing**:
- Base unit: 4px
- Padding: 8px, 12px, 16px, 24px
- Margins: 4px, 8px, 16px

**Visual Effects**:
- Border radius: 4px (buttons), 8px (panels)
- Box shadows: 0 2px 8px rgba(0,0,0,0.3)
- Transitions: 150ms ease-in-out

### Components

#### 1. Header Bar
- Agent dropdown selector (Codex / Claude Code)
- Status indicator (Ready / Running / Error)
- Settings button (gear icon)
- Minimize/Maximize/Close buttons (if custom titlebar)

#### 2. File Tree
- Folder/file icons with expand/collapse
- Right-click context menu (New File, New Folder, Delete, Rename)
- Double-click to open file
- Current working directory indicator
- Refresh button

#### 3. Chat Interface
- **Message List**:
  - User messages (right-aligned, blue background)
  - Agent messages (left-aligned, dark background)
  - Code blocks with syntax highlighting and copy button
  - Timestamp display
  - Streaming indicator (animated dots)
- **Input Area**:
  - Multi-line textarea with auto-resize
  - Send button (Ctrl+Enter to send)
  - Clear chat button

#### 4. Terminal Output Panel
- Collapsible via toggle button
- Shows raw agent CLI output
- Auto-scroll to bottom
- Clear button
- Copy output button

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl+K | Command palette |
| Ctrl+Enter | Send message |
| Ctrl+L | Clear chat |
| Ctrl+S | Toggle sidebar |
| Ctrl+` | Toggle terminal panel |
| Escape | Close dialogs |

## Functionality Specification

### Core Features

#### 1. Agent Management
- Switch between Codex and Claude Code agents
- Detect if agent CLI is installed
- Show installation instructions if not found
- Remember last selected agent

#### 2. Chat Interface
- Send messages to agent
- Display streaming responses in real-time
- Show code blocks with syntax highlighting
- Copy code blocks to clipboard
- Clear chat history
- Persist chat history to local storage

#### 3. Terminal Integration
- Spawn agent CLI as child process
- Stream stdout/stderr to terminal panel
- Send input to agent stdin
- Handle process lifecycle (start, stop, restart)

#### 4. File Tree
- Display project directory structure
- Expand/collapse folders
- Watch for file system changes
- Support basic operations (create, delete, rename)

### User Interactions and Flows

1. **Starting the App**:
   - Check for agent CLI installation
   - Show welcome screen if neither agent found
   - Load last project directory or show directory picker

2. **Sending a Message**:
   - User types in input area
   - Press Ctrl+Enter or click Send
   - Message appears in chat
   - Agent process receives message
   - Streaming response appears in chat
   - Terminal panel shows raw output

3. **Switching Agents**:
   - Click agent dropdown
   - Select new agent
   - Current process is stopped
   - New agent process is started

### Edge Cases

- Handle agent CLI not installed
- Handle agent process crash
- Handle very long messages (truncation)
- Handle network timeouts
- Handle file system permission errors
- Handle concurrent requests (queue or reject)

## Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme renders correctly with specified colors
- [ ] File tree shows folder hierarchy with icons
- [ ] Chat messages display with correct alignment
- [ ] Code blocks have syntax highlighting
- [ ] Terminal panel shows colored output
- [ ] All buttons have hover states

### Functional Checkpoints
- [ ] Can select between Codex and Claude Code
- [ ] Chat messages can be sent and received
- [ ] Response streams in real-time
- [ ] File tree displays directory contents
- [ ] Terminal shows agent CLI output
- [ ] Keyboard shortcuts work
- [ ] App persists state between sessions

### Performance Checkpoints
- [ ] App starts in under 3 seconds
- [ ] Chat response appears within 500ms
- [ ] File tree loads within 1 second
- [ ] UI remains responsive during agent execution
