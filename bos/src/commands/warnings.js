const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const fs = require('fs');
const path = require('path');

const warningsFile = path.join(__dirname, '../data/warnings.json');

function loadWarnings() {
  if (!fs.existsSync(warningsFile)) {
    return {};
  }
  return JSON.parse(fs.readFileSync(warningsFile, 'utf-8'));
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warnings')
    .setDescription('View warnings for a user')
    .addUserOption(option =>
      option
        .setName('user')
        .setDescription('The user to check warnings for')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const user = interaction.options.getUser('user');
    const warnings = loadWarnings();

    if (
      !warnings[interaction.guildId] ||
      !warnings[interaction.guildId][user.id] ||
      warnings[interaction.guildId][user.id].length === 0
    ) {
      return interaction.reply({
        content: `${user.tag} has no warnings.`,
        ephemeral: true,
      });
    }

    const userWarnings = warnings[interaction.guildId][user.id];
    const embed = new EmbedBuilder()
      .setColor('#FFFF00')
      .setTitle(`⚠️ Warnings for ${user.tag}`)
      .setDescription(`Total warnings: ${userWarnings.length}`)
      .setTimestamp();

    userWarnings.forEach((warning, index) => {
      const date = new Date(warning.timestamp).toLocaleDateString();
      embed.addFields({
        name: `Warning #${index + 1}`,
        value: `**Reason:** ${warning.reason}\n**Date:** ${date}`,
        inline: false,
      });
    });

    await interaction.reply({ embeds: [embed] });
  },
};
