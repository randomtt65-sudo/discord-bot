const { EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

const evidenceFile = path.join(__dirname, '../data/evidence.json');

function loadEvidence() {
  if (!fs.existsSync(path.dirname(evidenceFile))) {
    fs.mkdirSync(path.dirname(evidenceFile), { recursive: true });
  }
  if (!fs.existsSync(evidenceFile)) {
    fs.writeFileSync(evidenceFile, '{}');
  }
  return JSON.parse(fs.readFileSync(evidenceFile, 'utf-8'));
}

function saveEvidence(evidence) {
  fs.writeFileSync(evidenceFile, JSON.stringify(evidence, null, 2));
}

module.exports = {
  prefix: 'addevi',
  async run(client, message, args) {
    // Check permissions
    if (!message.member.permissions.has('ModerateMembers')) {
      return message.reply('❌ You need the Moderate Members permission to use this command.');
    }

    // Get mentioned user
    const user = message.mentions.users.first();
    if (!user) {
      return message.reply('❌ Please mention a user. Usage: `?addevi @user <reason>`');
    }

    // Get reason
    const reason = args.slice(1).join(' ');
    if (!reason) {
      return message.reply('❌ Please provide a reason. Usage: `?addevi @user <reason>`');
    }

    // Check for attachments
    if (message.attachments.size === 0) {
      return message.reply('❌ Please attach an image/proof as evidence.');
    }

    const evidence = loadEvidence();

    if (!evidence[message.guildId]) {
      evidence[message.guildId] = {};
    }

    if (!evidence[message.guildId][user.id]) {
      evidence[message.guildId][user.id] = [];
    }

    // Store each attachment
    const attachmentUrls = Array.from(message.attachments.values()).map(att => att.url);

    const evidenceEntry = {
      reason: reason,
      moderator: message.author.id,
      timestamp: Date.now(),
      attachments: attachmentUrls,
    };

    evidence[message.guildId][user.id].push(evidenceEntry);
    saveEvidence(evidence);

    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('📸 Evidence Added')
      .addFields(
        { name: 'User', value: `${user.tag}`, inline: true },
        { name: 'Added by', value: `${message.author.tag}`, inline: true },
        { name: 'Reason', value: reason, inline: false },
        { name: 'Attachments', value: `${attachmentUrls.length} file(s)`, inline: true }
      )
      .setTimestamp();

    await message.reply({ embeds: [embed] });
  },
};
