const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { addStat, logModAction } = require('../utils/moderation');

const warningsFile = path.join(__dirname, '../data/warnings.json');

function loadWarnings() {
  if (!fs.existsSync(path.dirname(warningsFile))) {
    fs.mkdirSync(path.dirname(warningsFile), { recursive: true });
  }
  if (!fs.existsSync(warningsFile)) {
    fs.writeFileSync(warningsFile, '{}');
  }
  return JSON.parse(fs.readFileSync(warningsFile, 'utf-8'));
}

function saveWarnings(warnings) {
  fs.writeFileSync(warningsFile, JSON.stringify(warnings, null, 2));
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Warn a user')
    .addUserOption(option =>
      option
        .setName('user')
        .setDescription('The user to warn')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('reason')
        .setDescription('Reason for the warning')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason');
    const warnings = loadWarnings();

    if (user.id === interaction.user.id) {
      return interaction.reply({
        content: '❌ You cannot warn yourself.',
        ephemeral: true,
      });
    }

    if (!warnings[interaction.guildId]) {
      warnings[interaction.guildId] = {};
    }

    if (!warnings[interaction.guildId][user.id]) {
      warnings[interaction.guildId][user.id] = [];
    }

    warnings[interaction.guildId][user.id].push({
      reason: reason,
      moderator: interaction.user.id,
      timestamp: Date.now(),
    });

    saveWarnings(warnings);

    // Add stat to staff member
    addStat(interaction.user.id, 'warns');

    const userWarnings = warnings[interaction.guildId][user.id];
    const warningCount = userWarnings.length;

    const embed = new EmbedBuilder()
      .setColor('#FFFF00')
      .setTitle('⚠️ User Warned')
      .addFields(
        { name: 'User', value: `${user.tag} (${user.id})`, inline: true },
        { name: 'Warned by', value: `${interaction.user.tag}`, inline: true },
        { name: 'Reason', value: reason, inline: false },
        { name: 'Total Warnings', value: `${warningCount}`, inline: true }
      )
      .setTimestamp();

    // Log to mod-log channel
    await logModAction(interaction.client, interaction.guildId, embed);

    await interaction.reply({ embeds: [embed] });

    try {
      await user.send({
        embeds: [
          new EmbedBuilder()
            .setColor('#FFFF00')
            .setTitle(`⚠️ You have been warned in ${interaction.guild.name}`)
            .addFields(
              { name: 'Reason', value: reason },
              { name: 'Total Warnings', value: `${warningCount}` }
            )
            .setTimestamp(),
        ],
      });
    } catch {
      // User has DMs disabled
    }
  },
};
