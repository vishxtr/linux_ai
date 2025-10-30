import React, { useState } from 'react';
import ChatPanel from './components/ChatPanel';
import TaskList from './components/TaskList';
import LogsViewer from './components/LogsViewer';
import Settings from './components/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleActionExecuted = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const tabs = [
    { id: 'chat', label: 'Chat Assistant', icon: '💬' },
    { id: 'tasks', label: 'Automations', icon: '⚙️' },
    { id: 'logs', label: 'Logs', icon: '📋' },
    { id: 'settings', label: 'Settings', icon: '🔧' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-clay-bg-start via-clay-bg-mid to-clay-bg-end p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-5xl font-bold text-clay-text mb-3 tracking-tight">
            Groq Automation Assistant
          </h1>
          <p className="text-clay-text-secondary text-lg">
            Automate your Linux system with natural language commands
          </p>
        </header>

        {/* Navigation Tabs */}
        <nav className="flex justify-center gap-4 mb-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-8 py-4 rounded-3xl font-semibold text-lg
                transition-all duration-300 transform
                ${activeTab === tab.id
                  ? 'bg-clay-primary text-white shadow-clay-active scale-105'
                  : 'bg-clay-surface text-clay-text shadow-clay hover:scale-102 hover:shadow-clay-hover'
                }
              `}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Content Area */}
        <div className="bg-clay-surface rounded-3xl shadow-clay-deep p-8">
          {activeTab === 'chat' && <ChatPanel onActionExecuted={handleActionExecuted} />}
          {activeTab === 'tasks' && <TaskList key={refreshTrigger} />}
          {activeTab === 'logs' && <LogsViewer key={refreshTrigger} />}
          {activeTab === 'settings' && <Settings />}
        </div>
      </div>
    </div>
  );
}

export default App;
