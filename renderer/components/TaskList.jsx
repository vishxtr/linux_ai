import React, { useState, useEffect } from 'react';

function TaskList() {
  const [automations, setAutomations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAutomations();
  }, []);

  const loadAutomations = async () => {
    setLoading(true);
    try {
      const data = await window.electronAPI.getAutomations();
      setAutomations(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load automations:', error);
      setAutomations([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-clay-text-secondary text-xl">Loading automations...</div>
      </div>
    );
  }

  if (automations.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">📋</div>
        <h3 className="text-2xl font-bold text-clay-text mb-3">No Automations Yet</h3>
        <p className="text-clay-text-secondary">
          Create your first automation using the Chat Assistant
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-clay-text">Your Automations</h2>
        <button
          onClick={loadAutomations}
          className="bg-clay-primary text-white font-semibold px-6 py-3 rounded-2xl 
                   shadow-clay hover:shadow-clay-hover transform hover:scale-105 transition-all"
        >
          Refresh
        </button>
      </div>

      <div className="space-y-4">
        {automations.map(automation => (
          <AutomationCard key={automation.id} automation={automation} />
        ))}
      </div>
    </div>
  );
}

function AutomationCard({ automation }) {
  const [expanded, setExpanded] = useState(false);
  const params = JSON.parse(automation.params);

  return (
    <div className="bg-white rounded-2xl shadow-clay p-6 hover:shadow-clay-hover transition-all">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">⚙️</span>
            <h3 className="text-xl font-bold text-clay-text">{automation.name}</h3>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              automation.enabled ? 'bg-clay-success text-white' : 'bg-gray-300 text-gray-600'
            }`}>
              {automation.enabled ? 'Active' : 'Disabled'}
            </span>
          </div>
          
          <div className="ml-12 space-y-2">
            <p className="text-clay-text-secondary">
              <span className="font-semibold">Action:</span> {automation.action}
            </p>
            {automation.schedule && (
              <p className="text-clay-text-secondary">
                <span className="font-semibold">Schedule:</span> {automation.schedule}
              </p>
            )}
            <p className="text-clay-text-muted text-sm">
              Created: {new Date(automation.created_at).toLocaleString()}
            </p>
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="bg-clay-surface text-clay-text px-4 py-2 rounded-xl 
                   shadow-clay hover:shadow-clay-hover transition-all"
        >
          {expanded ? 'Hide' : 'Details'}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 ml-12 bg-clay-surface rounded-xl p-4 shadow-clay-inset">
          <h4 className="font-semibold text-clay-text mb-2">Parameters:</h4>
          <pre className="text-sm text-clay-text-muted overflow-x-auto">
            {JSON.stringify(params, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default TaskList;
