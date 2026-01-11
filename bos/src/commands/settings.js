const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { loadSettings } = require('../utils/settings');

module.exports = {
  prefix: 'settings',
  async run(client, message, args) {
    // Check permissions
    if (!message.member.permissions.has(PermissionFlagsBits.Administrator)) {
      return message.reply('❌ Only administrators can view settings.');
    }

    const settings = loadSettings(message.guildId);

    const logChannelText = settings.logChannelId ? `<#${settings.logChannelId}>` : 'Not set';
    const staffRoleText = settings.staffRoleId ? `<@&${settings.staffRoleId}>` : 'Not set';
    const muteRoleText = settings.muteRoleId ? `<@&${settings.muteRoleId}>` : 'Not set';

    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('⚙️ Server Settings')
      .addFields(
        { name: 'Prefix', value: `\`${settings.prefix}\``, inline: true },
        { name: 'Log Channel', value: logChannelText, inline: true },
        { name: 'Staff Role', value: staffRoleText, inline: true },
        { name: 'Mute Role', value: muteRoleText, inline: true }
      )
      .setDescription(
        '**How to configure:**\n' +
        `\`${settings.prefix}setprefix <prefix>\` - Change command prefix\n` +
        `\`${settings.prefix}setlogchannel <#channel>\` - Set mod-log channel\n` +
        `\`${settings.prefix}setstaffrole <@role>\` - Set staff role\n` +
        `\`${settings.prefix}setmuterole <@role>\` - Set mute role`
      )
      .setTimestamp();

    message.reply({ embeds: [embed] });
  },
};
