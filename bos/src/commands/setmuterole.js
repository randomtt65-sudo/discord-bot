const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { updateSetting } = require('../utils/settings');

module.exports = {
  prefix: 'setmuterole',
  async run(client, message, args) {
    // Check permissions
    if (!message.member.permissions.has(PermissionFlagsBits.Administrator)) {
      return message.reply('❌ Only administrators can set the mute role.');
    }

    const role = message.mentions.roles.first();

    if (!role) {
      return message.reply('❌ Please mention a role. Usage: `?setmuterole @role`');
    }

    updateSetting(message.guildId, 'muteRoleId', role.id);

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Mute Role Updated')
      .setDescription(`Mute role set to: ${role}`)
      .setTimestamp();

    message.reply({ embeds: [embed] });
  },
};
