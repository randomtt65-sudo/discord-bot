# Discord Moderation Bot

A custom Discord moderation bot built with discord.js featuring comprehensive moderation commands.

## Features

- **Kick** - Remove users from the server with optional reasons
- **Ban** - Permanently ban users with message deletion options
- **Mute** - Timeout users for specified durations
- **Warn** - Issue warnings with persistent tracking per server
- **Warnings** - View all warnings for a specific user

## Requirements

- Node.js 18.0.0 or higher
- Discord Bot Token
- discord.js 14.0.0 or higher

## Installation

1. Clone the repository or download the project files
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```
   DISCORD_TOKEN=your_bot_token_here
   CLIENT_ID=your_client_id_here
   GUILD_ID=your_guild_id_here
   ```

4. Start the bot:
   ```bash
   npm start
   ```

## Development

To run the bot with auto-reload on file changes:

```bash
npm run dev
```

## Commands

### /kick
Kick a user from the server.
- `user` (required) - The user to kick
- `reason` (optional) - Reason for the kick

### /ban
Ban a user from the server.
- `user` (required) - The user to ban
- `reason` (optional) - Reason for the ban
- `delete_messages` (optional) - Delete messages from 0-7 days ago

### /mute
Timeout a user for a specified duration.
- `user` (required) - The user to mute
- `duration` (required) - Duration in minutes
- `reason` (optional) - Reason for the mute

### /warn
Issue a warning to a user.
- `user` (required) - The user to warn
- `reason` (required) - Reason for the warning

### /warnings
View all warnings for a user.
- `user` (required) - The user to check

## Project Structure

```
├── src/
│   ├── commands/        # Command files
│   ├── events/          # Event handlers
│   ├── utils/           # Utility functions
│   ├── data/            # Data storage (warnings)
│   └── index.js         # Main bot file
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Permissions Required

The bot requires the following permissions:
- Manage Members (for mute/timeout)
- Kick Members
- Ban Members
- Send Messages
- Embed Links

## Notes

- Warnings are stored per server in `src/data/warnings.json`
- The bot cannot moderate users with higher role permissions
- All moderation actions are logged in the Discord server

## License

MIT
