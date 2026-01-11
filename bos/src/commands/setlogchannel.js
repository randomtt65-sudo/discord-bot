const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { updateSetting } = require('../utils/settings');

module.exports = {
  prefix: 'setlogchannel',
  async run(client, message, args) {
    // Check permissions
    if (!message.member.permissions.has(PermissionFlagsBits.Administrator)) {
      return message.reply('❌ Only administrators can set the log channel.');
    }

    const channel = message.mentions.channels.first() || message.channel;

    if (!channel.isTextBased()) {
      return message.reply('❌ Channel must be a text channel.');
    }

    updateSetting(message.guildId, 'logChannelId', channel.id);

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Log Channel Updated')
      .setDescription(`Mod-log channel set to: ${channel}`)
      .setTimestamp();

    message.reply({ embeds: [embed] });
  },
};
