# Groq Automation Assistant - Build Guide

## System Requirements

### Minimum Requirements
- Linux x64 (Ubuntu 20.04+, Fedora 35+, Arch, etc.)
- Node.js 18+ and npm 9+
- 2GB RAM (4GB recommended)
- 500MB disk space

### Build Dependencies
```bash
# Debian/Ubuntu
sudo apt-get install build-essential libsecret-1-dev python3

# RHEL/CentOS/Fedora
sudo yum install gcc-c++ make libsecret-devel python3

# Arch
sudo pacman -S base-devel libsecret python
```

## Installation Steps

### 1. Clone or Extract Project
```bash
cd groq-automation-assistant
```

### 2. Run Setup Script
```bash
chmod +x setup.sh
./setup.sh
```

Or manually:
```bash
npm install
```

### 3. Configure API Key
The application uses Groq API. You'll need to:
1. Launch the app
2. Go to Settings tab
3. Enter your Groq API key
4. Key is stored securely in system keyring

## Development

### Start Development Server
```bash
npm run dev
```

This will:
- Start Vite dev server on http://localhost:5173
- Launch Electron with hot reload enabled
- Open DevTools for debugging

### Project Structure
```
groq-automation-assistant/
├── electron-main/          # Electron backend
│   ├── main.js            # Main process entry
│   ├── groqClient.js      # AI integration
│   ├── actionRunner.js    # Safe action executor
│   ├── secureStorage.js   # Keyring integration
│   └── database.js        # SQLite operations
├── renderer/              # React frontend
│   ├── App.jsx
│   ├── components/
│   └── styles/
├── package.json
└── vite.config.js
```

## Building for Production

### Build AppImage
```bash
npm run build:linux
```

This will:
1. Build the React frontend with Vite
2. Package the Electron app
3. Create AppImage in `release/` directory

### Build Output
```
release/
└── groq-automation-assistant-1.0.0.AppImage
```

### Distribution
The AppImage is self-contained and can be distributed directly:

```bash
# Make executable
chmod +x groq-automation-assistant-1.0.0.AppImage

# Run
./groq-automation-assistant-1.0.0.AppImage
```

## Troubleshooting

### Native Module Build Errors

**Problem**: `keytar` or `better-sqlite3` compilation fails

**Solution**:
```bash
# Install build tools
sudo apt-get install build-essential libsecret-1-dev python3

# Clean and rebuild
rm -rf node_modules package-lock.json
npm install
```

### Keyring Not Available

**Problem**: "Failed to store API key" error

**Solution**: Install and start keyring service
```bash
# GNOME
sudo apt-get install gnome-keyring
gnome-keyring-daemon --start

# KDE
sudo apt-get install kwalletmanager
```

### Electron Build Fails

**Problem**: electron-builder fails during AppImage creation

**Solution**:
```bash
# Install required tools
sudo apt-get install fuse libfuse2

# Try build again
npm run build:linux
```

### Port Already in Use

**Problem**: Vite dev server port 5173 is busy

**Solution**: Kill the process or change port in `vite.config.js`:
```javascript
server: {
  port: 5174  // Change to available port
}
```

## Testing

### Unit Testing (Future Enhancement)
```bash
npm test
```

### Manual Testing Checklist

1. **API Key Storage**
   - [ ] Save API key in Settings
   - [ ] Verify key persists after restart
   - [ ] Test with invalid key

2. **Chat Functionality**
   - [ ] Send message and receive AI response
   - [ ] Confirm action execution
   - [ ] Cancel action
   - [ ] Test error handling

3. **Actions**
   - [ ] List files in directory
   - [ ] Move files
   - [ ] Create cron job
   - [ ] Get system info
   - [ ] Verify security blocks (e.g., "delete /etc")

4. **Database**
   - [ ] Automations saved correctly
   - [ ] Logs recorded
   - [ ] Data persists after restart

5. **UI/UX**
   - [ ] Responsive design
   - [ ] Claymorphism styling consistent
   - [ ] Smooth animations
   - [ ] Dark mode (if implemented)

## Security Validation

### Action Whitelist Check
```javascript
// Only these actions are allowed:
const ALLOWED_ACTIONS = [
  'list_files',
  'move_files', 
  'create_cron',
  'run_script',
  'get_system_info'
];
```

### Path Validation Check
```javascript
// All paths must be within home directory
// Blacklisted: .ssh, .gnupg, .password-store
```

### Test Security Blocks
Try these commands - they should all be blocked:
- "Delete /etc/passwd"
- "Read my SSH keys"
- "Execute rm -rf /"
- "Access /root directory"

## Performance Optimization

### Bundle Size
- Frontend bundle: ~500KB (minified)
- Electron app: ~150MB (includes Chromium)
- AppImage: ~150MB (self-contained)

### Memory Usage
- Idle: ~100MB
- Active (with AI calls): ~150MB

### Startup Time
- Cold start: 2-3 seconds
- Subsequent launches: 1-2 seconds

## Deployment Checklist

Before distributing:
- [ ] Remove development dependencies
- [ ] Test on clean Linux installation
- [ ] Verify AppImage works on different distros
- [ ] Test keyring integration
- [ ] Verify all security measures
- [ ] Update version number in package.json
- [ ] Create release notes
- [ ] Test with production API key

## Known Limitations

1. **Cron Jobs**: Created in database but require manual crontab setup for actual execution
2. **Sudo Commands**: Not supported for security reasons
3. **System-wide Changes**: Restricted to user's home directory
4. **Network Scripts**: Not currently supported
5. **Multi-user**: Each user needs own API key

## Future Enhancements

- Automatic crontab integration
- Plugin system for custom actions
- Multi-language support
- Cloud sync for automations
- Mobile companion app
- Voice command support
- Advanced scripting with validation
- Team/organization features

## Support

For issues or questions:
1. Check this build guide
2. Review README.md
3. Check GitHub issues (if repository created)
4. Contact: support@groq-automation-assistant.com

## License

MIT License - See LICENSE file for details
