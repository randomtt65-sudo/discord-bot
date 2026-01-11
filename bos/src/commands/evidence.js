const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const fs = require('fs');
const path = require('path');

const evidenceFile = path.join(__dirname, '../data/evidence.json');

function loadEvidence() {
  if (!fs.existsSync(evidenceFile)) {
    return {};
  }
  return JSON.parse(fs.readFileSync(evidenceFile, 'utf-8'));
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('evidence')
    .setDescription('View evidence for a user')
    .addUserOption(option =>
      option
        .setName('user')
        .setDescription('The user to check evidence for')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const user = interaction.options.getUser('user');
    const evidence = loadEvidence();

    if (
      !evidence[interaction.guildId] ||
      !evidence[interaction.guildId][user.id] ||
      evidence[interaction.guildId][user.id].length === 0
    ) {
      return interaction.reply({
        content: `No evidence found for ${user.tag}.`,
        ephemeral: true,
      });
    }

    const userEvidence = evidence[interaction.guildId][user.id];
    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle(`📸 Evidence for ${user.tag}`)
      .setDescription(`Total evidence entries: ${userEvidence.length}`)
      .setTimestamp();

    userEvidence.forEach((entry, index) => {
      const date = new Date(entry.timestamp).toLocaleDateString();
      const attachmentText = entry.attachments.map((url, i) => `[Attachment ${i + 1}](${url})`).join('\n');
      
      embed.addFields({
        name: `Evidence #${index + 1}`,
        value: `**Reason:** ${entry.reason}\n**Date:** ${date}\n**Files:**\n${attachmentText}`,
        inline: false,
      });
    });

    await interaction.reply({ embeds: [embed] });
  },
};
