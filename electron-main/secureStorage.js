const keytar = require('keytar');

const SERVICE_NAME = 'groq-automation-assistant';
const ACCOUNT_NAME = 'api-key';

async function storeApiKey(apiKey) {
  try {
    await keytar.setPassword(SERVICE_NAME, ACCOUNT_NAME, apiKey);
    return true;
  } catch (error) {
    console.error('Failed to store API key:', error);
    throw new Error('Failed to securely store API key');
  }
}

async function getApiKey() {
  try {
    return await keytar.getPassword(SERVICE_NAME, ACCOUNT_NAME);
  } catch (error) {
    console.error('Failed to retrieve API key:', error);
    return null;
  }
}

async function deleteApiKey() {
  try {
    return await keytar.deletePassword(SERVICE_NAME, ACCOUNT_NAME);
  } catch (error) {
    console.error('Failed to delete API key:', error);
    return false;
  }
}

module.exports = { storeApiKey, getApiKey, deleteApiKey };
