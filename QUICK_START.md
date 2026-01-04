# Quick Start Guide

**Goal:** Get your Industrial AI Guild Discord server up and running in 30 minutes.

## Step 1: Create the Server (5 min)

1. Open Discord desktop or web app
2. Click the **"+"** button in the left sidebar
3. Choose **"Create My Own"** → **"For a club or community"**
4. Name it: **"Industrial AI Guild"**
5. Upload an icon (optional - can do later)

## Step 2: Create Channels (10 min)

Delete the default channels and create these:

### Text Channels (Create in this order):

1. **📌 welcome**
   - Right-click channel → Edit Channel → Permissions
   - Click @everyone → Disable "Send Messages"
   - This makes it read-only

2. **📋 introductions**
3. **📜 rules**
4. **💬 general**
5. **🎨 showcase**
6. **📚 learning-resources**
7. **🤝 collaboration**

### Voice Channel:

8. **🎙️ General Voice**

**Tip:** Use the emoji picker (Windows: Win+. | Mac: Cmd+Ctrl+Space) for channel icons

## Step 3: Add Welcome Messages (5 min)

Copy and paste these into your channels:

**In #welcome:**
- Copy content from `templates/welcome-message.md`
- Post it
- Right-click message → Pin Message

**In #introductions:**
- Copy content from `templates/introduction-template.md`
- Post it
- Pin it

**In #rules:**
- Copy content from `templates/rules.md`
- Post it
- Pin it

## Step 4: Add a Welcome Bot (5 min)

**Easiest Option - Use MEE6:**

1. Go to https://mee6.xyz/
2. Click **"Add to Discord"**
3. Select your **Industrial AI Guild** server
4. Authorize the bot
5. In MEE6 Dashboard:
   - Go to **Welcome** plugin
   - Enable it
   - Set channel to **#welcome**
   - Customize the welcome message
   - Save

**Alternative:** Build custom bot (see `bot/README.md`) - more work but fully customizable

## Step 5: Adjust Server Settings (5 min)

**Server Settings → Overview:**
- Upload server icon (if you haven't)
- Write server description

**Server Settings → Moderation:**
- Verification Level: **Medium**
- Explicit Content Filter: **Scan messages from all members**

**Server Settings → Community:**
- Click **"Enable Community"**
- Set #rules as your Rules channel
- Set #general as your Community Updates channel

## Step 6: Invite Members

**Create an invite link:**
1. Right-click any channel → Invite People
2. Click **"Edit invite link"**
3. Set expiration: Never (or your preference)
4. Set max uses: No limit (or your preference)
5. Copy link and share with your initial members

## You're Done! 🎉

Your server is ready. Now:
- Introduce yourself in #introductions
- Invite your first members
- Monitor activity
- Adjust as needed

---

## Next Steps (Optional)

- [ ] Add more bots (Dyno for moderation)
- [ ] Create custom roles
- [ ] Setup auto-moderation
- [ ] Create a welcome screen
- [ ] Add server boosts (if applicable)
- [ ] Schedule first voice chat session

## Need Help?

- Check `README.md` for detailed info
- Discord support: https://support.discord.com/
- Community setup guide: https://discord.com/community
