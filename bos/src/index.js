const { Client, IntentsBitField, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { loadSettings } = require('./utils/settings');
require('dotenv').config();

const client = new Client({
  intents: [
    IntentsBitField.Flags.Guilds,
    IntentsBitField.Flags.GuildMembers,
    IntentsBitField.Flags.GuildMessages,
    IntentsBitField.Flags.MessageContent,
    IntentsBitField.Flags.DirectMessages,
  ],
});

client.commands = new Collection();
client.cooldowns = new Collection();
client.prefixCommands = new Collection();

// Load commands
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);
  
  // Load slash commands
  if (command.data && command.execute) {
    client.commands.set(command.data.name, command);
  }
  
  // Load prefix commands
  if (command.prefix && command.run) {
    client.prefixCommands.set(command.prefix, command);
  }
}

// Load events
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
  const filePath = path.join(eventsPath, file);
  const event = require(filePath);
  if (event.once) {
    client.once(event.name, (...args) => event.execute(client, ...args));
  } else {
    client.on(event.name, (...args) => event.execute(client, ...args));
  }
}

// Handle message commands
client.on('messageCreate', async message => {
  if (message.author.bot) return;

  // Get server-specific settings
  const settings = loadSettings(message.guildId);
  const PREFIX = settings.prefix;

  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const commandName = args.shift().toLowerCase();

  const command = client.prefixCommands.get(commandName);

  if (!command) return;

  try {
    await command.run(client, message, args);
  } catch (error) {
    console.error(error);
    message.reply('❌ An error occurred while executing this command.');
  }
});

client.login(process.env.DISCORD_TOKEN);
