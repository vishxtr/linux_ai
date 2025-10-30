import React, { useState } from 'react';

function ChatPanel({ onActionExecuted }) {
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  const handleSend = async () => {
    if (!userInput.trim()) return;

    const userMessage = { type: 'user', content: userInput };
    setMessages(prev => [...prev, userMessage]);
    setUserInput('');
    setLoading(true);

    try {
      const response = await window.electronAPI.sendToGroq(userInput);
      
      if (response.error) {
        setMessages(prev => [...prev, { type: 'error', content: response.error }]);
      } else {
        setMessages(prev => [...prev, {
          type: 'ai',
          content: response.explanation,
          action: response
        }]);
        
        // Check if action is safe
        if (response.safe !== false) {
          setPendingAction(response);
        }
      }
    } catch (error) {
      setMessages(prev => [...prev, { type: 'error', content: `Error: ${error.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async () => {
    if (!pendingAction) return;

    setLoading(true);
    try {
      const result = await window.electronAPI.executeAction(pendingAction);
      
      if (result.success) {
        setMessages(prev => [...prev, {
          type: 'success',
          content: `Action completed successfully!`,
          data: result.data
        }]);
        onActionExecuted();
      } else {
        setMessages(prev => [...prev, {
          type: 'error',
          content: `Action failed: ${result.error}`
        }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        type: 'error',
        content: `Execution error: ${error.message}`
      }]);
    } finally {
      setPendingAction(null);
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setPendingAction(null);
    setMessages(prev => [...prev, { type: 'system', content: 'Action cancelled by user.' }]);
  };

  return (
    <div className="flex flex-col h-[600px]">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto mb-6 space-y-4 pr-2">
        {messages.length === 0 && (
          <div className="text-center text-clay-text-secondary py-20">
            <div className="text-6xl mb-4">🤖</div>
            <p className="text-xl">Ask me to automate tasks on your Linux system!</p>
            <div className="mt-6 space-y-2 text-sm">
              <p className="text-clay-text-muted">Try: "List all files in my Downloads folder"</p>
              <p className="text-clay-text-muted">Try: "Create a cron job to backup my documents daily"</p>
            </div>
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <MessageBubble key={idx} message={msg} />
        ))}
        
        {loading && (
          <div className="flex items-center gap-3 text-clay-text-secondary">
            <div className="w-3 h-3 bg-clay-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-clay-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-clay-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        )}
      </div>

      {/* Confirmation Panel */}
      {pendingAction && (
        <div className="mb-6 bg-clay-warning rounded-2xl shadow-clay-inner p-6 border-2 border-clay-primary">
          <h3 className="font-bold text-clay-text mb-3 text-lg">Confirm Action</h3>
          <p className="text-clay-text-secondary mb-4">{pendingAction.explanation}</p>
          <div className="bg-clay-surface rounded-xl p-4 mb-4 shadow-clay-inset">
            <code className="text-sm text-clay-text-muted">
              Action: {pendingAction.action}<br/>
              Params: {JSON.stringify(pendingAction.params, null, 2)}
            </code>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleConfirm}
              className="flex-1 bg-clay-success text-white font-semibold py-3 px-6 rounded-2xl 
                       shadow-clay hover:shadow-clay-hover transform hover:scale-105 transition-all"
              disabled={loading}
            >
              Execute
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-clay-danger text-white font-semibold py-3 px-6 rounded-2xl 
                       shadow-clay hover:shadow-clay-hover transform hover:scale-105 transition-all"
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="flex gap-4">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type your command here..."
          className="flex-1 bg-white text-clay-text px-6 py-4 rounded-2xl 
                   shadow-clay-inset focus:outline-none focus:ring-2 focus:ring-clay-primary
                   placeholder-clay-text-muted"
          disabled={loading}
        />
        <button
          onClick={handleSend}
          disabled={loading || !userInput.trim()}
          className="bg-clay-primary text-white font-semibold px-8 py-4 rounded-2xl 
                   shadow-clay hover:shadow-clay-hover transform hover:scale-105 transition-all
                   disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          Send
        </button>
      </div>
    </div>
  );
}

function MessageBubble({ message }) {
  const styles = {
    user: 'bg-clay-primary text-white ml-auto shadow-clay',
    ai: 'bg-clay-surface text-clay-text shadow-clay',
    error: 'bg-clay-danger text-white shadow-clay',
    success: 'bg-clay-success text-white shadow-clay',
    system: 'bg-clay-surface text-clay-text-secondary shadow-clay-inner'
  };

  return (
    <div className={`max-w-[80%] p-5 rounded-2xl ${styles[message.type]} ${message.type === 'user' ? 'ml-auto' : ''}`}>
      <p className="whitespace-pre-wrap">{message.content}</p>
      {message.data && (
        <div className="mt-3 p-4 bg-white bg-opacity-20 rounded-xl text-sm">
          <pre className="overflow-x-auto">{JSON.stringify(message.data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default ChatPanel;
