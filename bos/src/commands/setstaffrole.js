const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { updateSetting } = require('../utils/settings');

module.exports = {
  prefix: 'setstaffrole',
  async run(client, message, args) {
    // Check permissions
    if (!message.member.permissions.has(PermissionFlagsBits.Administrator)) {
      return message.reply('❌ Only administrators can set the staff role.');
    }

    const role = message.mentions.roles.first();

    if (!role) {
      return message.reply('❌ Please mention a role. Usage: `?setstaffrole @role`');
    }

    updateSetting(message.guildId, 'staffRoleId', role.id);

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Staff Role Updated')
      .setDescription(`Staff role set to: ${role}`)
      .setTimestamp();

    message.reply({ embeds: [embed] });
  },
};
