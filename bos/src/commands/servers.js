const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../utils/owner');

module.exports = {
  prefix: 'servers',
  async run(client, message, args) {
    // Check if user is owner
    if (!isOwner(message.author.id)) {
      return message.reply('❌ Only the bot owner can use this command.');
    }

    const guilds = client.guilds.cache;
    const guildList = guilds.map(g => `**${g.name}** (${g.id}) - ${g.memberCount} members`).join('\n');

    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('🖥️ Bot Servers')
      .setDescription(guildList || 'No servers')
      .addFields(
        { name: 'Total Servers', value: `${guilds.size}`, inline: true },
        { name: 'Total Members', value: `${guilds.reduce((sum, g) => sum + g.memberCount, 0)}`, inline: true }
      )
      .setTimestamp();

    message.reply({ embeds: [embed] });
  },
};
