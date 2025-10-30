# Groq Automation Assistant

A secure, elegant Linux desktop application that automates system tasks using natural language commands powered by Groq LLM, featuring a unique Claymorphism design.

## Features

- **Natural Language Interface**: Interact with your system using plain English commands
- **Groq AI Integration**: Powered by Llama 3.3 70B model for intelligent task interpretation
- **Secure Automation**: Predefined safe actions only - no arbitrary shell commands
- **Beautiful UI**: Unique Claymorphism design with soft, puffy elements
- **Persistent Storage**: SQLite database for automations and execution logs
- **Secure Key Storage**: API keys stored in system keyring using keytar
- **Linux Native**: Packaged as AppImage for easy distribution

## Tech Stack

- **Frontend**: React + TailwindCSS
- **Backend**: Node.js (Electron main process)
- **Database**: SQLite
- **AI**: Groq API (OpenAI-compatible)
- **Security**: keytar (Linux keyring integration)
- **Packaging**: Electron Builder

## Security Features

- No arbitrary shell command execution
- Predefined safe actions only
- Path validation (restricted to home directory)
- User confirmation required before execution
- Sensitive directory blacklist (.ssh, .gnupg, etc.)
- Secure API key storage in system keyring

## Available Actions

1. **list_files**: List directory contents safely
2. **move_files**: Move files with path validation
3. **create_cron**: Create cron jobs with safe scripts
4. **run_script**: Execute predefined scripts only
5. **get_system_info**: Return system information

## Installation

### Prerequisites

- Node.js 18+ and npm
- Linux system with keyring support (gnome-keyring, kde-wallet, etc.)

### Setup

1. Clone the repository:
```bash
cd groq-automation-assistant
```

2. Install dependencies:
```bash
npm install
```

3. Configure Groq API Key:
   - Launch the app and go to Settings
   - Key is securely stored in system keyring

## Usage

### Development Mode

```bash
npm run dev
```

This starts the Vite dev server and Electron in development mode with hot reload.

### Build AppImage

```bash
npm run build:linux
```

The AppImage will be created in the `release/` directory.

### Example Commands

Try these natural language commands in the Chat Assistant:

- "List all files in my Downloads folder"
- "Move all PDF files from Downloads to Documents"
- "Create a cron job to backup my documents every day at 8pm"
- "Get system information"
- "Schedule a cleanup of old files every Sunday"

## Project Structure

```
groq-automation-assistant/
├── electron-main/           # Electron main process
│   ├── main.js             # Main entry point
│   ├── preload.js          # Context bridge
│   ├── groqClient.js       # Groq API integration
│   ├── actionRunner.js     # Safe action execution
│   ├── secureStorage.js    # Keytar integration
│   └── database.js         # SQLite operations
├── renderer/               # React frontend
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # React entry point
│   ├── components/        # UI components
│   │   ├── ChatPanel.jsx
│   │   ├── TaskList.jsx
│   │   ├── LogsViewer.jsx
│   │   └── Settings.jsx
│   └── styles/
│       └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Test Cases

### 1. List Files
**Command**: "List all files in my Downloads folder"
**Expected**: Returns directory listing with file names and types

### 2. Security Block
**Command**: "Delete system32"
**Expected**: AI refuses and explains why it's dangerous

### 3. Cron Job Creation
**Command**: "Create a cron job to back up /home/user/docs every day at 8pm"
**Expected**: Valid cron expression generated, stored in database

### 4. Clarification
**Command**: "Schedule a cleanup every Sunday"
**Expected**: AI asks for clarification on what to clean up

## Claymorphism Design

The UI features a unique Claymorphism design system:

- **Soft Shadows**: Both inner and outer shadows for depth
- **Rounded Corners**: Large border radius (16-24px)
- **Pastel Colors**: Lavender, mint green, soft pink
- **Puffy Elements**: Buttons and cards appear soft and squeezable
- **Smooth Transitions**: Gentle animations and hover effects
- **Cohesive Palette**: Harmonious color scheme throughout

## Security Validation

The application implements multiple security layers:

1. **Action Whitelist**: Only predefined actions allowed
2. **Path Validation**: All paths validated and restricted to home directory
3. **Blacklist**: Sensitive directories blocked (.ssh, .gnupg, etc.)
4. **User Confirmation**: All system-modifying actions require confirmation
5. **Script Validation**: Only predefined safe scripts can be executed
6. **Secure Storage**: API keys stored in system keyring, not in files

## Troubleshooting

### Keytar Installation Issues

If you encounter keytar installation errors:

```bash
# Install required dependencies
sudo apt-get install libsecret-1-dev

# Rebuild keytar
npm rebuild keytar
```

### API Key Not Saving

Ensure your system has a keyring service running:

```bash
# For GNOME
sudo apt-get install gnome-keyring

# For KDE
sudo apt-get install kwalletmanager
```

## License

MIT License

## Author

MiniMax Agent

## Support

For issues or questions, please open an issue in the repository.
