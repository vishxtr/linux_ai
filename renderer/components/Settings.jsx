import React, { useState, useEffect } from 'react';

function Settings() {
  const [apiKey, setApiKey] = useState('');
  const [currentKey, setCurrentKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadApiKey();
  }, []);

  const loadApiKey = async () => {
    try {
      const key = await window.electronAPI.getApiKey();
      if (key) {
        setCurrentKey(key.substring(0, 20) + '...' + key.substring(key.length - 4));
      }
    } catch (error) {
      console.error('Failed to load API key:', error);
    }
  };

  const handleSaveApiKey = async () => {
    if (!apiKey.trim()) {
      setMessage({ type: 'error', text: 'Please enter an API key' });
      return;
    }

    setLoading(true);
    try {
      const result = await window.electronAPI.storeApiKey(apiKey);
      if (result.success) {
        setMessage({ type: 'success', text: 'API key saved securely!' });
        setApiKey('');
        loadApiKey();
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to save API key' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: `Error: ${error.message}` });
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(null), 5000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-clay-text mb-8">Settings</h2>

      {/* API Key Section */}
      <div className="bg-white rounded-2xl shadow-clay p-8 mb-6">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-4xl">🔑</span>
          <div>
            <h3 className="text-xl font-bold text-clay-text">Groq API Key</h3>
            <p className="text-clay-text-secondary text-sm">
              Securely stored using system keyring
            </p>
          </div>
        </div>

        {currentKey && (
          <div className="mb-4 bg-clay-surface rounded-xl p-4 shadow-clay-inset">
            <p className="text-sm text-clay-text-muted">
              <span className="font-semibold">Current key:</span> {currentKey}
            </p>
          </div>
        )}

        <div className="space-y-4">
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter your Groq API key"
            className="w-full bg-white text-clay-text px-5 py-4 rounded-xl 
                     shadow-clay-inset focus:outline-none focus:ring-2 focus:ring-clay-primary
                     placeholder-clay-text-muted"
          />
          <button
            onClick={handleSaveApiKey}
            disabled={loading}
            className="w-full bg-clay-primary text-white font-semibold py-4 rounded-2xl 
                     shadow-clay hover:shadow-clay-hover transform hover:scale-105 transition-all
                     disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? 'Saving...' : 'Save API Key'}
          </button>
        </div>

        {message && (
          <div className={`mt-4 p-4 rounded-xl ${
            message.type === 'success' ? 'bg-clay-success' : 'bg-clay-danger'
          } text-white shadow-clay`}>
            {message.text}
          </div>
        )}
      </div>

      {/* Information Section */}
      <div className="bg-white rounded-2xl shadow-clay p-8">
        <h3 className="text-xl font-bold text-clay-text mb-4">About</h3>
        <div className="space-y-3 text-clay-text-secondary">
          <InfoRow label="Version" value="1.0.0" />
          <InfoRow label="Model" value="llama-3.3-70b-versatile" />
          <InfoRow label="Platform" value="Linux" />
          <InfoRow label="Database" value="SQLite (Local)" />
        </div>

        <div className="mt-6 pt-6 border-t border-clay-border">
          <h4 className="font-semibold text-clay-text mb-3">Security Features</h4>
          <ul className="space-y-2 text-sm text-clay-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-clay-success font-bold">✓</span>
              <span>API keys stored in system keyring (keytar)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-clay-success font-bold">✓</span>
              <span>Predefined actions only - no arbitrary shell commands</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-clay-success font-bold">✓</span>
              <span>Path validation and sandboxing</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-clay-success font-bold">✓</span>
              <span>User confirmation required before execution</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between items-center py-2">
      <span className="font-semibold">{label}:</span>
      <span className="text-clay-text-muted">{value}</span>
    </div>
  );
}

export default Settings;
