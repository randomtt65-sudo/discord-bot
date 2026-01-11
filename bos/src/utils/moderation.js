const fs = require('fs');
const path = require('path');
const axios = require('axios');
const { loadSettings } = require('./settings');

const STATS_FILE = 'src/data/staffStats.json';

// Load staff stats
function loadStats() {
  if (!fs.existsSync(STATS_FILE)) {
    fs.writeFileSync(STATS_FILE, JSON.stringify({}));
  }
  return JSON.parse(fs.readFileSync(STATS_FILE, 'utf-8'));
}

// Save staff stats
function saveStats(data) {
  fs.writeFileSync(STATS_FILE, JSON.stringify(data, null, 2));
}

// Add stat to staff member
function addStat(staffId, action) {
  const data = loadStats();
  const sid = String(staffId);

  if (!data[sid]) {
    data[sid] = {
      warns: 0,
      bans: 0,
      mutes: 0,
      kicks: 0,
      verbal: 0,
    };
  }

  if (data[sid][action] !== undefined) {
    data[sid][action]++;
  }

  saveStats(data);
}

// Download attachment
async function downloadAttachment(attachment) {
  const proofsDir = 'src/data/proofs';
  if (!fs.existsSync(proofsDir)) {
    fs.mkdirSync(proofsDir, { recursive: true });
  }

  const ext = attachment.name.split('.').pop();
  const filename = `${attachment.id}_${Date.now()}.${ext}`;
  const filepath = path.join(proofsDir, filename);

  try {
    const response = await axios.get(attachment.url, { responseType: 'arraybuffer' });
    fs.writeFileSync(filepath, response.data);
    return filepath;
  } catch (error) {
    console.error('Error downloading attachment:', error);
    return null;
  }
}

// Log moderation action to mod-log channel
async function logModAction(client, guildId, embed) {
  try {
    const settings = loadSettings(guildId);
    const logChannelId = settings.logChannelId;

    if (!logChannelId) {
      console.warn(`⚠️ No log channel set for guild ${guildId}`);
      return;
    }

    const logChannel = await client.channels.fetch(logChannelId);
    if (logChannel && logChannel.isTextBased()) {
      await logChannel.send({ embeds: [embed] });
    }
  } catch (error) {
    console.error('Error logging mod action:', error);
  }
}

module.exports = {
  loadStats,
  saveStats,
  addStat,
  downloadAttachment,
  logModAction,
};
