const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../utils/owner');

module.exports = {
  prefix: 'guildlist',
  async run(client, message, args) {
    // Check if user is owner
    if (!isOwner(message.author.id)) {
      return message.reply('❌ Only the bot owner can use this command.');
    }

    const guilds = client.guilds.cache.sort((a, b) => b.memberCount - a.memberCount);
    let page = parseInt(args[0]) || 1;
    const pageSize = 10;
    const maxPages = Math.ceil(guilds.size / pageSize);

    if (page < 1) page = 1;
    if (page > maxPages) page = maxPages;

    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const pageGuilds = guilds.toJSON().slice(start, end);

    let description = '';
    pageGuilds.forEach((guild, index) => {
      description += `**${start + index + 1}. ${guild.name}**\n`;
      description += `├ ID: \`${guild.id}\`\n`;
      description += `├ Members: ${guild.memberCount}\n`;
      description += `├ Owner: <@${guild.ownerId}>\n`;
      description += `└ Created: <t:${Math.floor(guild.createdTimestamp / 1000)}>\n\n`;
    });

    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('📋 Detailed Guild List')
      .setDescription(description)
      .setFooter({ text: `Page ${page} of ${maxPages}` })
      .setTimestamp();

    message.reply({ embeds: [embed] });
  },
};
