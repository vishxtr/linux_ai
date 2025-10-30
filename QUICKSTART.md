# Quick Start Guide

## 1. Prerequisites

Install system dependencies:

```bash
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install -y build-essential libsecret-1-dev python3 nodejs npm

# Fedora
sudo dnf install -y gcc-c++ make libsecret-devel python3 nodejs npm

# Arch
sudo pacman -S base-devel libsecret python nodejs npm
```

## 2. Setup

```bash
# Navigate to project
cd groq-automation-assistant

# Run setup script
chmod +x setup.sh
./setup.sh

# OR manually install
npm install
```

## 3. Configure API Key

The Groq API key is already provided in the documentation:
```
```

You'll enter this in the Settings tab after launching the app.

## 4. Development Mode

```bash
npm run dev
```

This opens the app with hot reload enabled.

## 5. Build AppImage

```bash
npm run build:linux
```

Find the AppImage in `release/` directory.

## 6. Test the App

Try these commands in the Chat interface:
- "List files in my Downloads folder"
- "Show system information"
- "Create a backup schedule for Sunday at midnight"

## 7. Documentation

- `README.md` - Overview and features
- `BUILD_GUIDE.md` - Detailed build instructions
- `SECURITY.md` - Security implementation
- `TEST_CASES.md` - Testing scenarios
- `DESIGN_GUIDE.md` - UI design system
- `PROJECT_SUMMARY.md` - Complete project overview

## Troubleshooting

**Problem**: npm install fails
**Solution**: Install build-essential and libsecret-1-dev

**Problem**: Keytar error
**Solution**: `sudo apt-get install libsecret-1-dev && npm rebuild`

**Problem**: API key won't save
**Solution**: Ensure gnome-keyring or kwallet is running

## Support

Refer to BUILD_GUIDE.md for comprehensive troubleshooting.
