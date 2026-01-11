const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { addStat, logModAction } = require('../utils/moderation');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Ban a user from the server')
    .addUserOption(option =>
      option
        .setName('user')
        .setDescription('The user to ban')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('reason')
        .setDescription('Reason for the ban')
        .setRequired(false)
    )
    .addIntegerOption(option =>
      option
        .setName('delete_messages')
        .setDescription('Delete messages from this many days ago (0-7)')
        .setMinValue(0)
        .setMaxValue(7)
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  async execute(interaction) {
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason') || 'No reason provided';
    const deleteMessagesDays = interaction.options.getInteger('delete_messages') || 0;
    const member = interaction.guild.members.cache.get(user.id);

    if (member && member.id === interaction.user.id) {
      return interaction.reply({
        content: '❌ You cannot ban yourself.',
        ephemeral: true,
      });
    }

    if (member && !member.bannable) {
      return interaction.reply({
        content: '❌ I cannot ban this user. They may have higher permissions.',
        ephemeral: true,
      });
    }

    try {
      await interaction.guild.members.ban(user, {
        reason: reason,
        deleteMessageSeconds: deleteMessagesDays * 86400,
      });

      // Add stat to staff member
      addStat(interaction.user.id, 'bans');

      const embed = new EmbedBuilder()
        .setColor('#FF0000')
        .setTitle('✅ User Banned')
        .addFields(
          { name: 'User', value: `${user.tag} (${user.id})`, inline: true },
          { name: 'Banned by', value: `${interaction.user.tag}`, inline: true },
          { name: 'Reason', value: reason, inline: false },
          { name: 'Messages Deleted', value: `${deleteMessagesDays} day(s)`, inline: true }
        )
        .setTimestamp();

      // Log to mod-log channel
      await logModAction(interaction.client, interaction.guildId, embed);

      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      await interaction.reply({
        content: '❌ Failed to ban the user.',
        ephemeral: true,
      });
    }
  },
};
