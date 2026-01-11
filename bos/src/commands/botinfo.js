const { EmbedBuilder, version } = require('discord.js');
const { isOwner } = require('../utils/owner');

module.exports = {
  prefix: 'botinfo',
  async run(client, message, args) {
    // Check if user is owner
    if (!isOwner(message.author.id)) {
      return message.reply('❌ Only the bot owner can use this command.');
    }

    const uptime = formatUptime(client.uptime);
    const owner = await client.users.fetch(process.env.OWNER_ID);

    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('🤖 Bot Information')
      .setThumbnail(client.user.displayAvatarURL({ dynamic: true }))
      .addFields(
        { name: 'Bot Name', value: client.user.username, inline: true },
        { name: 'Bot ID', value: client.user.id, inline: true },
        { name: 'Owner', value: `${owner.tag}`, inline: true },
        { name: 'Discord.js Version', value: version, inline: true },
        { name: 'Node Version', value: process.version, inline: true },
        { name: 'Uptime', value: uptime, inline: true },
        { name: 'Servers', value: `${client.guilds.cache.size}`, inline: true },
        { name: 'Users', value: `${client.users.cache.size}`, inline: true },
        { name: 'Channels', value: `${client.channels.cache.size}`, inline: true }
      )
      .setTimestamp();

    message.reply({ embeds: [embed] });
  },
};

function formatUptime(ms) {
  const days = Math.floor(ms / 86400000);
  const hours = Math.floor((ms % 86400000) / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
