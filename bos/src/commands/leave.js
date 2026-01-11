const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../utils/owner');

module.exports = {
  prefix: 'leave',
  async run(client, message, args) {
    // Check if user is owner
    if (!isOwner(message.author.id)) {
      return message.reply('❌ Only the bot owner can use this command.');
    }

    const guildId = args[0];

    if (!guildId) {
      return message.reply('❌ Please provide a server ID. Usage: `?leave <server_id>`');
    }

    try {
      const guild = await client.guilds.fetch(guildId);
      await guild.leave();

      const embed = new EmbedBuilder()
        .setColor('#00FF00')
        .setTitle('✅ Left Server')
        .setDescription(`Successfully left **${guild.name}**`)
        .setTimestamp();

      message.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      message.reply('❌ Could not find or leave that server.');
    }
  },
};
