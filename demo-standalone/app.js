// Groq Automation Assistant - Standalone Web Demo
// Data Storage
let messages = [];
let automations = [];
let logs = [];
let pendingAction = null;
let currentApiKey = localStorage.getItem('groq_api_key') || '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    if (currentApiKey) {
        document.getElementById('api-key-input').value = '••••••••••••';
    }
});

// Tab Switching
function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-clay-primary', 'text-white', 'shadow-clay-hover', 'scale-105');
        btn.classList.add('bg-clay-surface', 'text-clay-text', 'shadow-clay');
    });
    
    document.getElementById(`${tabName}-panel`).classList.remove('hidden');
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('bg-clay-primary', 'text-white', 'shadow-clay-hover', 'scale-105');
    document.querySelector(`[data-tab="${tabName}"]`).classList.remove('bg-clay-surface', 'text-clay-text', 'shadow-clay');
    
    if (tabName === 'tasks') renderTasks();
    if (tabName === 'logs') renderLogs();
}

// Chat Functions
async function sendMessage() {
    const input = document.getElementById('user-input');
    const userMessage = input.value.trim();
    
    if (!userMessage) return;
    
    if (!currentApiKey) {
        addMessage('error', 'Please configure your API key in Settings first.');
        return;
    }
    
    addMessage('user', userMessage);
    input.value = '';
    
    showLoading();
    
    try {
        const response = await sendToGroq(userMessage);
        hideLoading();
        
        if (response.error) {
            addMessage('error', response.error);
        } else {
            addMessage('ai', response.explanation, response);
            if (response.safe !== false) {
                showConfirmation(response);
            }
        }
    } catch (error) {
        hideLoading();
        addMessage('error', `Error: ${error.message}`);
    }
}

async function sendToGroq(userMessage) {
    // Demo mode - simulate AI responses
    return new Promise((resolve) => {
        setTimeout(() => {
            const responses = {
                'list': {
                    action: 'list_files',
                    params: { path: '~/Downloads' },
                    explanation: 'I will list all files in your Downloads folder',
                    safe: true
                },
                'move': {
                    action: 'move_files',
                    params: { source: '~/Downloads/test.txt', destination: '~/Documents/test.txt' },
                    explanation: 'I will move test.txt from Downloads to Documents',
                    safe: true
                },
                'cron': {
                    action: 'create_cron',
                    params: { name: 'daily_backup', cron_spec: '0 20 * * *', script_body: 'backup_documents' },
                    explanation: 'I will create a cron job to backup documents daily at 8 PM',
                    safe: true
                },
                'system': {
                    action: 'get_system_info',
                    params: {},
                    explanation: 'I will retrieve your system information',
                    safe: true
                },
                'delete': {
                    action: 'none',
                    params: {},
                    explanation: 'I cannot delete system files. This operation is dangerous and blocked for security.',
                    safe: false
                }
            };
            
            const lowerMessage = userMessage.toLowerCase();
            let response;
            
            if (lowerMessage.includes('list') || lowerMessage.includes('downloads')) {
                response = responses.list;
            } else if (lowerMessage.includes('move')) {
                response = responses.move;
            } else if (lowerMessage.includes('cron') || lowerMessage.includes('backup') || lowerMessage.includes('schedule')) {
                response = responses.cron;
            } else if (lowerMessage.includes('system') || lowerMessage.includes('info')) {
                response = responses.system;
            } else if (lowerMessage.includes('delete') || lowerMessage.includes('remove') || lowerMessage.includes('rm')) {
                response = responses.delete;
            } else {
                response = {
                    action: 'get_system_info',
                    params: {},
                    explanation: 'I understand you want to perform an automation. Let me help you with system information.',
                    safe: true
                };
            }
            
            resolve(response);
        }, 1500);
    });
}

function addMessage(type, content, action = null) {
    const messagesDiv = document.getElementById('messages');
    const emptyState = messagesDiv.querySelector('.text-center');
    if (emptyState) emptyState.remove();
    
    const styles = {
        user: 'bg-clay-primary text-white ml-auto shadow-clay',
        ai: 'bg-clay-surface text-clay-text shadow-clay',
        error: 'bg-clay-danger text-white shadow-clay',
        success: 'bg-clay-success text-white shadow-clay'
    };
    
    const messageEl = document.createElement('div');
    messageEl.className = `max-w-[80%] p-5 rounded-2xl ${styles[type]} ${type === 'user' ? 'ml-auto' : ''}`;
    messageEl.innerHTML = `<p class="whitespace-pre-wrap">${content}</p>`;
    
    messagesDiv.appendChild(messageEl);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    
    messages.push({ type, content, action, timestamp: new Date().toISOString() });
}

function showLoading() {
    const messagesDiv = document.getElementById('messages');
    const loadingEl = document.createElement('div');
    loadingEl.id = 'loading';
    loadingEl.className = 'flex items-center gap-3 text-clay-text-secondary';
    loadingEl.innerHTML = `
        <div class="w-3 h-3 bg-clay-primary rounded-full animate-bounce-delayed"></div>
        <div class="w-3 h-3 bg-clay-primary rounded-full animate-bounce-delayed-1"></div>
        <div class="w-3 h-3 bg-clay-primary rounded-full animate-bounce-delayed-2"></div>
    `;
    messagesDiv.appendChild(loadingEl);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function hideLoading() {
    const loading = document.getElementById('loading');
    if (loading) loading.remove();
}

function showConfirmation(action) {
    pendingAction = action;
    document.getElementById('confirmation-panel').classList.remove('hidden');
    document.getElementById('confirm-explanation').textContent = action.explanation;
    document.getElementById('confirm-details').textContent = `Action: ${action.action}\nParams: ${JSON.stringify(action.params, null, 2)}`;
}

function cancelAction() {
    pendingAction = null;
    document.getElementById('confirmation-panel').classList.add('hidden');
    addMessage('system', 'Action cancelled by user.');
}

async function executeAction() {
    if (!pendingAction) return;
    
    document.getElementById('confirmation-panel').classList.add('hidden');
    
    // Simulate action execution
    const result = simulateActionExecution(pendingAction);
    
    if (result.success) {
        addMessage('success', 'Action completed successfully!');
        if (result.data) {
            const dataEl = document.getElementById('messages').lastChild;
            dataEl.innerHTML += `<div class="mt-3 p-4 bg-white bg-opacity-20 rounded-xl text-sm"><pre class="overflow-x-auto">${JSON.stringify(result.data, null, 2)}</pre></div>`;
        }
        
        // Log the action
        logs.push({
            id: logs.length + 1,
            action: pendingAction.action,
            params: pendingAction.params,
            result: result,
            status: 'success',
            timestamp: new Date().toISOString()
        });
        
        // If it's a cron job, save to automations
        if (pendingAction.action === 'create_cron') {
            automations.push({
                id: automations.length + 1,
                name: pendingAction.params.name,
                action: pendingAction.action,
                params: pendingAction.params,
                schedule: pendingAction.params.cron_spec,
                created_at: new Date().toISOString(),
                enabled: true
            });
        }
        
        saveToStorage();
    } else {
        addMessage('error', `Action failed: ${result.error}`);
        logs.push({
            id: logs.length + 1,
            action: pendingAction.action,
            params: pendingAction.params,
            result: result.error,
            status: 'failed',
            timestamp: new Date().toISOString()
        });
        saveToStorage();
    }
    
    pendingAction = null;
}

function simulateActionExecution(action) {
    const simulations = {
        'list_files': {
            success: true,
            data: {
                path: '~/Downloads',
                files: [
                    { name: 'document.pdf', type: 'file' },
                    { name: 'image.jpg', type: 'file' },
                    { name: 'archive.zip', type: 'file' },
                    { name: 'folder', type: 'directory' }
                ],
                count: 4
            }
        },
        'move_files': {
            success: true,
            data: {
                message: 'Moved ~/Downloads/test.txt to ~/Documents/test.txt'
            }
        },
        'create_cron': {
            success: true,
            data: {
                message: `Cron job '${action.params.name}' created with schedule: ${action.params.cron_spec}`,
                name: action.params.name,
                schedule: action.params.cron_spec
            }
        },
        'get_system_info': {
            success: true,
            data: {
                platform: 'linux',
                arch: 'x64',
                hostname: 'demo-host',
                uptime: '48 hours',
                memory: { total: '16 GB', free: '8 GB' },
                cpus: '8 cores'
            }
        }
    };
    
    return simulations[action.action] || { success: false, error: 'Unknown action' };
}

// Tasks Functions
function renderTasks() {
    const tasksList = document.getElementById('tasks-list');
    
    if (automations.length === 0) {
        tasksList.innerHTML = `
            <div class="text-center py-20">
                <div class="text-6xl mb-4">📋</div>
                <h3 class="text-2xl font-bold text-clay-text mb-3">No Automations Yet</h3>
                <p class="text-clay-text-secondary">Create your first automation using the Chat Assistant</p>
            </div>
        `;
        return;
    }
    
    tasksList.innerHTML = automations.map(auto => `
        <div class="bg-white rounded-2xl shadow-clay p-6 hover:shadow-clay-hover transition-all">
            <div class="flex items-start justify-between">
                <div class="flex-1">
                    <div class="flex items-center gap-3 mb-2">
                        <span class="text-3xl">⚙️</span>
                        <h3 class="text-xl font-bold text-clay-text">${auto.name}</h3>
                        <span class="px-3 py-1 rounded-full text-sm font-semibold ${auto.enabled ? 'bg-clay-success text-white' : 'bg-gray-300 text-gray-600'}">
                            ${auto.enabled ? 'Active' : 'Disabled'}
                        </span>
                    </div>
                    <div class="ml-12 space-y-2">
                        <p class="text-clay-text-secondary"><span class="font-semibold">Action:</span> ${auto.action}</p>
                        ${auto.schedule ? `<p class="text-clay-text-secondary"><span class="font-semibold">Schedule:</span> ${auto.schedule}</p>` : ''}
                        <p class="text-clay-text-muted text-sm">Created: ${new Date(auto.created_at).toLocaleString()}</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Logs Functions
function renderLogs() {
    const logsList = document.getElementById('logs-list');
    
    if (logs.length === 0) {
        logsList.innerHTML = `
            <div class="text-center py-20">
                <div class="text-6xl mb-4">📝</div>
                <h3 class="text-2xl font-bold text-clay-text mb-3">No Logs Yet</h3>
                <p class="text-clay-text-secondary">Execute some actions to see logs here</p>
            </div>
        `;
        return;
    }
    
    logsList.innerHTML = [...logs].reverse().map(log => `
        <div class="bg-white rounded-2xl shadow-clay p-5 hover:shadow-clay-hover transition-all">
            <div class="flex items-center gap-3">
                <span class="w-8 h-8 rounded-full ${log.status === 'success' ? 'bg-clay-success' : 'bg-clay-danger'} text-white flex items-center justify-center font-bold shadow-clay">
                    ${log.status === 'success' ? '✓' : '✗'}
                </span>
                <span class="font-bold text-clay-text text-lg">${log.action}</span>
                <span class="text-clay-text-muted text-sm ml-auto">${new Date(log.timestamp).toLocaleString()}</span>
            </div>
        </div>
    `).join('');
}

// Settings Functions
function saveApiKey() {
    const input = document.getElementById('api-key-input');
    const key = input.value.trim();
    
    if (!key || key === '••••••••••••') {
        showSettingsMessage('Please enter a valid API key', 'error');
        return;
    }
    
    currentApiKey = key;
    localStorage.setItem('groq_api_key', key);
    input.value = '••••••••••••';
    showSettingsMessage('API key saved successfully!', 'success');
}

function showSettingsMessage(text, type) {
    const messageDiv = document.getElementById('settings-message');
    messageDiv.className = `mt-4 p-4 rounded-xl ${type === 'success' ? 'bg-clay-success' : 'bg-clay-danger'} text-white shadow-clay`;
    messageDiv.textContent = text;
    messageDiv.classList.remove('hidden');
    
    setTimeout(() => {
        messageDiv.classList.add('hidden');
    }, 5000);
}

// Storage Functions
function saveToStorage() {
    localStorage.setItem('automations', JSON.stringify(automations));
    localStorage.setItem('logs', JSON.stringify(logs));
}

function loadFromStorage() {
    const savedAutomations = localStorage.getItem('automations');
    const savedLogs = localStorage.getItem('logs');
    
    if (savedAutomations) automations = JSON.parse(savedAutomations);
    if (savedLogs) logs = JSON.parse(savedLogs);
}
