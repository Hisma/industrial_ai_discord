# Industrial AI Discord Server

A private Discord community for AI and Industrial Automation Engineers to collaborate, learn, and share.

## Server Name Suggestions
- **Industrial AI Guild** (recommended)
- AutomationAI Collective
- Smart Industry Hub
- IndustryAI Engineers

## Quick Setup Guide

### 1. Create the Discord Server (Manual Steps)

1. **Open Discord** and click the "+" button on the left sidebar
2. **Select "Create My Own"** → "For a club or community"
3. **Name your server** (e.g., "Industrial AI Guild")
4. **Upload a server icon** (optional - you can use AI-related imagery)

### 2. Create Channels

#### Text Channels
Create these channels in order (Discord will auto-create #general):

```
📢 WELCOME & INFO
├─ 📌 welcome          (read-only, welcome new members)
├─ 📋 introductions    (members introduce themselves)
├─ 📜 rules            (server rules and guidelines)

💬 COMMUNITY
├─ 💬 general          (general discussion)
├─ 🎨 showcase         (share projects & work)
├─ 📚 learning-resources (curated learning materials)
├─ 🤝 collaboration    (professional collaboration opportunities)

🔧 RESOURCES
├─ 🔗 useful-links     (pinned resources)
├─ 📰 industry-news    (AI/automation news)
```

#### Voice Channels
```
🔊 VOICE
├─ 🎙️ General Voice    (group chats, masterminds)
├─ 🔇 Focus Room       (optional - quiet coworking)
```

### 3. Channel Setup Details

#### Welcome Channel
1. Go to channel settings → Permissions
2. Set `@everyone` to:
   - ❌ Send Messages: OFF
   - ✅ View Channel: ON
   - ✅ Read Message History: ON
3. Post a welcome message (see `templates/welcome-message.md`)

#### Introductions Channel
- Keep open for everyone
- Pin an introduction template as the first message

#### Learning Resources
- Consider making this slow-mode (30-60 seconds) to keep quality high
- Members can post helpful links, courses, papers

### 4. Roles Setup

Create these roles (Server Settings → Roles):

1. **Admin** - Full permissions (you)
2. **Moderator** - Manage messages, members, channels
3. **Member** - Default role for active participants
4. **New Member** - Auto-assigned to new joins (optional)

### 5. Essential Bots

You have two options:

#### Option A: Use Existing Bots (Easiest - No Code)

**MEE6** (Welcome + Moderation):
- Add: https://mee6.xyz/
- Setup welcome messages in #welcome
- Auto-assign roles
- Leveling system (optional)

**Dyno** (Moderation):
- Add: https://dyno.gg/
- Auto-moderation
- Custom commands
- Music (for voice channels)

#### Option B: Custom Welcome Bot (Advanced)
- See `bot/` folder for a simple custom bot
- Tracks joins and posts welcome messages
- Can be customized to your needs

### 6. Server Settings Recommendations

**Verification Level**: Medium
- Members must have a verified email
- Reduces spam/bot accounts

**Explicit Content Filter**: Scan messages from all members

**Default Notification Settings**: Only @mentions
- Prevents notification overload

**2FA Requirement for Moderators**: Enable
- Extra security for mod actions

### 7. Community Features

Enable these in Server Settings → Community:

1. **Enable Community**
   - Requires rules channel and guidelines
2. **Set Welcome Screen**
   - Highlight key channels
   - Add welcome description
3. **Discovery** (optional)
   - Make server discoverable if you want organic growth
   - Requires 1000+ members

### 8. Initial Content

Create and pin:
- Welcome message in #welcome
- Introduction template in #introductions
- Server rules in #rules
- Resource categories in #learning-resources

See `templates/` folder for message templates.

## Next Steps

1. Follow the manual setup steps above
2. Decide if you want existing bots (MEE6) or custom bot
3. Customize welcome messages and rules
4. Invite initial members
5. Monitor and adjust based on community needs

## Maintenance

- Review messages regularly
- Update learning resources
- Host monthly voice chat sessions
- Gather feedback from members

---

**Need help?** Check Discord's official guide: https://support.discord.com/hc/en-us/articles/204849977-How-do-I-create-a-server-
