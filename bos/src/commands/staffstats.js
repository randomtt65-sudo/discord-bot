const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { loadStats } = require('../utils/moderation');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('staffstats')
    .setDescription('View staff moderation statistics')
    .addUserOption(option =>
      option
        .setName('user')
        .setDescription('Staff member (optional)')
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const target = interaction.options.getUser('user') || interaction.user;
    const stats = loadStats();

    const staffStats = stats[target.id] || {
      warns: 0,
      bans: 0,
      mutes: 0,
      kicks: 0,
      verbal: 0,
    };

    const total = Object.values(staffStats).reduce((a, b) => a + b, 0);

    const embed = new EmbedBuilder()
      .setColor('#2F3136')
      .setTitle(`📊 Staff Stats: ${target.username}`)
      .setThumbnail(target.displayAvatarURL({ dynamic: true }))
      .setDescription(
        `\`\`\`
Warns   │ ${staffStats.warns}
Bans    │ ${staffStats.bans}
Mutes   │ ${staffStats.mutes}
Kicks   │ ${staffStats.kicks}
Verbal  │ ${staffStats.verbal}
\`\`\``
      )
      .addFields(
        {
          name: '📈 Summary',
          value: `Warns: **${staffStats.warns}** | Bans: **${staffStats.bans}**\nMutes: **${staffStats.mutes}** | Kicks: **${staffStats.kicks}**\nVerbal: **${staffStats.verbal}**`,
          inline: false,
        },
        {
          name: '🎯 Total Actions',
          value: `**${total}**`,
          inline: true,
        }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
