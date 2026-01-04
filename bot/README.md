# Custom Welcome Bot (Optional)

This is a simple Discord bot that:
- Welcomes new members in your #welcome channel
- Logs member joins/leaves
- Can be extended with custom commands

## When to Use This

**Use existing bots (MEE6/Dyno)** if you want:
- Quick setup (5 minutes)
- No code maintenance
- Proven features

**Use this custom bot** if you want:
- Full control and customization
- Learning experience
- Specific features not in other bots
- Data privacy (bot runs on your server)

## Quick Setup

### 1. Create Bot on Discord Developer Portal

1. Go to https://discord.com/developers/applications
2. Click "New Application"
3. Name it "Industrial AI Guild Bot"
4. Go to "Bot" tab → "Add Bot"
5. **Copy the token** (keep it secret!)
6. Enable these intents:
   - ✅ Presence Intent
   - ✅ Server Members Intent
   - ✅ Message Content Intent
7. Go to "OAuth2" → "URL Generator"
   - Scopes: `bot`
   - Permissions:
     - Send Messages
     - Embed Links
     - Read Message History
     - View Channels
8. Copy the generated URL and open it to invite bot to your server

### 2. Setup Bot Code

```bash
# Install Node.js dependencies
npm install

# Create .env file
cp .env.example .env

# Add your bot token to .env
# DISCORD_TOKEN=your_bot_token_here
# WELCOME_CHANNEL_ID=your_welcome_channel_id
# GUILD_ID=your_server_id

# Run the bot
npm start
```

### 3. Get Channel and Server IDs

Enable Developer Mode in Discord:
- User Settings → Advanced → Developer Mode: ON

Right-click on:
- Your server name → Copy ID (this is GUILD_ID)
- #welcome channel → Copy ID (this is WELCOME_CHANNEL_ID)

## Features

Current features:
- Welcome message when member joins
- Goodbye message when member leaves
- Member count tracking

Easily extendable to add:
- Custom commands
- Moderation features
- Role assignment
- And more!

## Alternative: Use MEE6 Instead

For quick setup without code:

1. Go to https://mee6.xyz/
2. Click "Add to Discord"
3. Select your server
4. Go to MEE6 Dashboard → Welcome
5. Configure welcome message:
   - Channel: #welcome
   - Message: Use the template from `/templates/welcome-message.md`
   - Enable "Send message as embed"
6. Enable "Give a role to new members" if you want auto-role assignment

**Done!** Much simpler if you don't need custom features.
