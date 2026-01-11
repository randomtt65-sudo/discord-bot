const fs = require('fs');
const path = require('path');

const SETTINGS_FILE = 'src/data/serverSettings.json';

// Default settings per server
const DEFAULT_SETTINGS = {
  prefix: '?',
  logChannelId: null,
  staffRoleId: null,
  muteRoleId: null,
};

// Load server settings
function loadSettings(guildId) {
  if (!fs.existsSync(SETTINGS_FILE)) {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify({}));
  }
  const data = JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf-8'));
  return data[guildId] || { ...DEFAULT_SETTINGS };
}

// Load all settings
function loadAllSettings() {
  if (!fs.existsSync(SETTINGS_FILE)) {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify({}));
  }
  return JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf-8'));
}

// Save server settings
function saveSettings(guildId, settings) {
  const data = loadAllSettings();
  data[guildId] = settings;
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(data, null, 2));
}

// Update specific setting
function updateSetting(guildId, key, value) {
  const settings = loadSettings(guildId);
  settings[key] = value;
  saveSettings(guildId, settings);
  return settings;
}

module.exports = {
  loadSettings,
  loadAllSettings,
  saveSettings,
  updateSetting,
  DEFAULT_SETTINGS,
};
