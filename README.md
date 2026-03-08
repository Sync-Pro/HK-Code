# X3Code

AI-powered coding assistant with an elegant landing page and Electron desktop application.

![X3Code](https://img.shields.io/badge/version-1.0.0-orange?style=flat-square)
![Electron](https://img.shields.io/badge/Electron-latest-blue?style=flat-square)
![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-38BDF8?style=flat-square)

## Features

- 🤖 **AI Coding Assistant** - Intelligent code completion and suggestions
- 💻 **Desktop Application** - Built with Electron for a native experience
- 🎨 **Modern UI** - Beautiful landing page with dark/light theme support
- ⚡ **Fast Performance** - Optimized Vite build system
- 🔒 **Secure** - Content Security Policy and security headers

## Tech Stack

- **Frontend**: React 18, TypeScript, TailwindCSS
- **Desktop**: Electron
- **Build Tool**: Vite
- **Deployment**: Vercel

## Project Structure

```
HK-Code/
├── electron/          # Electron main and preload scripts
├── src/               # React application source
│   ├── components/    # UI components
│   ├── store/         # State management
│   └── types/         # TypeScript types
├── landing-page/      # Landing page (deployed separately)
├── release/           # Built executables
└── dist/              # Production build output
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Build Electron app
npm run electron:build
```

## Development

```bash
# Run with hot reload
npm run dev

# Lint code
npm run lint

# Type check
npm run typecheck
```

## Security

This project follows security best practices:
- Content Security Policy (CSP) headers
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Secure dependency updates

## License

MIT License - see LICENSE file for details.

---

Built with ❤️ by [Sync-Pro](https://github.com/Sync-Pro)
