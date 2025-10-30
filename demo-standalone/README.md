# README - Standalone Web Demo

## Quick Start - Immediate Testing

This is a standalone web demo of the Groq Automation Assistant that works immediately without npm dependencies.

### Start Demo

```bash
cd demo-standalone
python3 -m http.server 8888
```

Then open your browser to: **http://localhost:8888**

### Features

✅ **Full UI Implementation**
- Claymorphism design with soft shadows and rounded corners
- Chat interface with natural language input
- Automations management tab
- Execution logs viewer
- Settings panel with API key storage

✅ **Simulated Functionality**
- AI response generation (simulated - no real API calls)
- Action confirmation dialogs
- Automation storage (localStorage)
- Execution logging
- Security demonstrations

✅ **Test Scenarios**
Try these commands in the chat:
- "List files in my Downloads folder"
- "Create a cron job to backup documents daily"
- "Show system information"
- "Delete system files" (will be refused for security)

### What's Simulated

- **AI Responses**: Pre-programmed responses based on keywords
- **File Operations**: Returns mock data
- **System Info**: Returns mock system details
- **Cron Jobs**: Stored but not actually scheduled

### Storage

- API key: Browser localStorage
- Automations: Browser localStorage
- Logs: Browser localStorage

### Limitations

This is a demonstration version showing:
- UI/UX design and interactions
- User workflows and confirmation dialogs
- Security architecture concepts
- Data persistence patterns

For full functionality with real Groq API, file operations, and system integration, use the Electron desktop application.

### Testing

1. **Configure API Key**:
   - Go to Settings tab
   - Enter any test key (e.g., "gsk_test123...")
   - Click Save API Key

2. **Test Chat**:
   - Return to Chat Assistant tab
   - Type: "List files in Downloads"
   - Click Send
   - Review AI response
   - Click Execute in confirmation dialog
   - See results

3. **View Automations**:
   - Create a cron job via chat
   - Go to Automations tab
   - See your scheduled task

4. **Check Logs**:
   - Go to Logs tab
   - View execution history

5. **Test Security**:
   - Type: "Delete system files"
   - See security refusal message

### Browser Compatibility

- Chrome/Chromium: ✅ Fully supported
- Firefox: ✅ Fully supported
- Safari: ✅ Fully supported
- Edge: ✅ Fully supported

### Development

This demo uses:
- Vanilla JavaScript (no build tools)
- TailwindCSS via CDN
- Browser localStorage API
- No external dependencies

Perfect for demonstrating the UI and workflows to users before deploying the full Electron application.
