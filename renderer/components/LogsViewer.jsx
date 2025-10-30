import React, { useState, useEffect } from 'react';

function LogsViewer() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    try {
      const data = await window.electronAPI.getLogs(100);
      setLogs(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load logs:', error);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = logs.filter(log => 
    filter === 'all' || log.status === filter
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-clay-text-secondary text-xl">Loading logs...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-clay-text">Execution Logs</h2>
        <div className="flex gap-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-white text-clay-text px-4 py-2 rounded-xl shadow-clay-inset 
                     focus:outline-none focus:ring-2 focus:ring-clay-primary"
          >
            <option value="all">All Logs</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
          </select>
          <button
            onClick={loadLogs}
            className="bg-clay-primary text-white font-semibold px-6 py-3 rounded-2xl 
                     shadow-clay hover:shadow-clay-hover transform hover:scale-105 transition-all"
          >
            Refresh
          </button>
        </div>
      </div>

      {filteredLogs.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-2xl font-bold text-clay-text mb-3">No Logs Yet</h3>
          <p className="text-clay-text-secondary">
            Execute some actions to see logs here
          </p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
          {filteredLogs.map(log => (
            <LogEntry key={log.id} log={log} />
          ))}
        </div>
      )}
    </div>
  );
}

function LogEntry({ log }) {
  const [expanded, setExpanded] = useState(false);
  
  const statusColors = {
    success: 'bg-clay-success',
    failed: 'bg-clay-danger'
  };

  const statusIcons = {
    success: '✓',
    failed: '✗'
  };

  return (
    <div className="bg-white rounded-2xl shadow-clay p-5 hover:shadow-clay-hover transition-all">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className={`w-8 h-8 rounded-full ${statusColors[log.status]} text-white 
                           flex items-center justify-center font-bold shadow-clay`}>
              {statusIcons[log.status]}
            </span>
            <span className="font-bold text-clay-text text-lg">{log.action}</span>
            <span className="text-clay-text-muted text-sm">
              {new Date(log.timestamp).toLocaleString()}
            </span>
          </div>
          
          {log.params && (
            <div className="ml-11 text-clay-text-secondary text-sm">
              {JSON.parse(log.params).path || JSON.parse(log.params).name || 'View details'}
            </div>
          )}
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="bg-clay-surface text-clay-text px-4 py-2 rounded-xl 
                   shadow-clay hover:shadow-clay-hover transition-all text-sm"
        >
          {expanded ? 'Hide' : 'Details'}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 ml-11 space-y-3">
          {log.params && (
            <div className="bg-clay-surface rounded-xl p-4 shadow-clay-inset">
              <h4 className="font-semibold text-clay-text mb-2 text-sm">Parameters:</h4>
              <pre className="text-xs text-clay-text-muted overflow-x-auto">
                {JSON.stringify(JSON.parse(log.params), null, 2)}
              </pre>
            </div>
          )}
          
          {log.result && (
            <div className="bg-clay-surface rounded-xl p-4 shadow-clay-inset">
              <h4 className="font-semibold text-clay-text mb-2 text-sm">Result:</h4>
              <pre className="text-xs text-clay-text-muted overflow-x-auto">
                {JSON.stringify(JSON.parse(log.result), null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default LogsViewer;
