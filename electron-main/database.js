const Database = require('better-sqlite3');
const path = require('path');
const { app } = require('electron');
const fs = require('fs');

let db;

function initDatabase() {
  const userDataPath = app.getPath('userData');
  const dbPath = path.join(userDataPath, 'automations.db');
  
  // Ensure directory exists
  if (!fs.existsSync(userDataPath)) {
    fs.mkdirSync(userDataPath, { recursive: true });
  }
  
  db = new Database(dbPath);
  
  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS automations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      action TEXT NOT NULL,
      params TEXT NOT NULL,
      schedule TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      enabled BOOLEAN DEFAULT 1
    )
  `);
  
  db.exec(`
    CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      action TEXT NOT NULL,
      params TEXT,
      result TEXT,
      status TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  
  console.log('Database initialized at:', dbPath);
}

function addAutomation({ name, action, params, schedule }) {
  const stmt = db.prepare(`
    INSERT INTO automations (name, action, params, schedule)
    VALUES (?, ?, ?, ?)
  `);
  return stmt.run(name, action, params, schedule);
}

function getAutomations() {
  const stmt = db.prepare('SELECT * FROM automations ORDER BY created_at DESC');
  return stmt.all();
}

function addLog({ action, params, result, status }) {
  const stmt = db.prepare(`
    INSERT INTO logs (action, params, result, status)
    VALUES (?, ?, ?, ?)
  `);
  return stmt.run(action, params, result, status);
}

function getLogs(limit = 50) {
  const stmt = db.prepare('SELECT * FROM logs ORDER BY timestamp DESC LIMIT ?');
  return stmt.all(limit);
}

module.exports = {
  initDatabase,
  addAutomation,
  getAutomations,
  addLog,
  getLogs
};
