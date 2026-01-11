const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { updateSetting, loadSettings } = require('../utils/settings');

module.exports = {
  prefix: 'setprefix',
  async run(client, message, args) {
    // Check permissions
    if (!message.member.permissions.has(PermissionFlagsBits.Administrator)) {
      return message.reply('❌ Only administrators can change the prefix.');
    }

    if (args.length === 0) {
      return message.reply('❌ Please provide a new prefix. Usage: `?setprefix <prefix>`');
    }

    const newPrefix = args[0];

    if (newPrefix.length > 5) {
      return message.reply('❌ Prefix cannot be longer than 5 characters.');
    }

    updateSetting(message.guildId, 'prefix', newPrefix);

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Prefix Updated')
      .setDescription(`New prefix set to: \`${newPrefix}\``)
      .setTimestamp();

    message.reply({ embeds: [embed] });
  },
};
