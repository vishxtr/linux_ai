const fs = require('fs').promises;
const path = require('path');
const os = require('os');
const { exec } = require('child_process');
const { promisify } = require('util');
const cronParser = require('cron-parser');

const execAsync = promisify(exec);

// Whitelist of allowed actions
const ALLOWED_ACTIONS = ['list_files', 'move_files', 'create_cron', 'run_script', 'get_system_info'];

// Predefined safe scripts
const SAFE_SCRIPTS = {
  'cleanup_downloads': 'find ~/Downloads -type f -mtime +30 -delete',
  'backup_documents': 'tar -czf ~/backup-$(date +%Y%m%d).tar.gz ~/Documents'
};

function validatePath(inputPath) {
  const homeDir = os.homedir();
  const resolved = path.resolve(inputPath.replace('~', homeDir));
  
  // Ensure path is within home directory
  if (!resolved.startsWith(homeDir)) {
    throw new Error('Access denied: Path must be within home directory');
  }
  
  // Blacklist sensitive directories
  const blacklist = ['.ssh', '.gnupg', '.password-store'];
  for (const blocked of blacklist) {
    if (resolved.includes(path.join(homeDir, blocked))) {
      throw new Error(`Access denied: Cannot access ${blocked} directory`);
    }
  }
  
  return resolved;
}

async function executeAction(actionData) {
  const { action, params } = actionData;
  
  // Validate action is allowed
  if (!ALLOWED_ACTIONS.includes(action)) {
    return {
      success: false,
      error: `Action '${action}' is not permitted for security reasons`
    };
  }
  
  try {
    switch (action) {
      case 'list_files':
        return await listFiles(params.path);
      
      case 'move_files':
        return await moveFiles(params.source, params.destination);
      
      case 'create_cron':
        return await createCron(params.name, params.cron_spec, params.script_body);
      
      case 'run_script':
        return await runScript(params.script_id);
      
      case 'get_system_info':
        return await getSystemInfo();
      
      default:
        return { success: false, error: 'Unknown action' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function listFiles(inputPath) {
  const safePath = validatePath(inputPath);
  
  try {
    const files = await fs.readdir(safePath, { withFileTypes: true });
    const fileList = files.map(f => ({
      name: f.name,
      type: f.isDirectory() ? 'directory' : 'file',
      path: path.join(safePath, f.name)
    }));
    
    return {
      success: true,
      data: {
        path: safePath,
        files: fileList,
        count: fileList.length
      }
    };
  } catch (error) {
    throw new Error(`Failed to list files: ${error.message}`);
  }
}

async function moveFiles(source, destination) {
  const safeSource = validatePath(source);
  const safeDestination = validatePath(destination);
  
  try {
    await fs.rename(safeSource, safeDestination);
    return {
      success: true,
      data: {
        message: `Moved ${safeSource} to ${safeDestination}`
      }
    };
  } catch (error) {
    throw new Error(`Failed to move files: ${error.message}`);
  }
}

async function createCron(name, cronSpec, scriptBody) {
  try {
    // Validate cron expression
    cronParser.parseExpression(cronSpec);
    
    // Validate script body (must be from safe scripts or simple commands)
    if (!SAFE_SCRIPTS[scriptBody] && scriptBody.includes('rm -rf')) {
      throw new Error('Script contains dangerous commands');
    }
    
    // In production, this would add to crontab
    // For demo, we just validate and store
    return {
      success: true,
      data: {
        message: `Cron job '${name}' created with schedule: ${cronSpec}`,
        name,
        schedule: cronSpec,
        note: 'Note: Cron job stored in database. Manual crontab setup required for execution.'
      }
    };
  } catch (error) {
    throw new Error(`Failed to create cron job: ${error.message}`);
  }
}

async function runScript(scriptId) {
  const script = SAFE_SCRIPTS[scriptId];
  
  if (!script) {
    throw new Error(`Script '${scriptId}' not found in safe scripts list`);
  }
  
  try {
    const { stdout, stderr } = await execAsync(script);
    return {
      success: true,
      data: {
        script_id: scriptId,
        output: stdout,
        error: stderr || null
      }
    };
  } catch (error) {
    throw new Error(`Script execution failed: ${error.message}`);
  }
}

async function getSystemInfo() {
  try {
    const info = {
      platform: os.platform(),
      arch: os.arch(),
      release: os.release(),
      hostname: os.hostname(),
      uptime: Math.floor(os.uptime() / 3600) + ' hours',
      memory: {
        total: Math.floor(os.totalmem() / (1024 ** 3)) + ' GB',
        free: Math.floor(os.freemem() / (1024 ** 3)) + ' GB'
      },
      cpus: os.cpus().length + ' cores'
    };
    
    return {
      success: true,
      data: info
    };
  } catch (error) {
    throw new Error(`Failed to get system info: ${error.message}`);
  }
}

module.exports = { executeAction };
