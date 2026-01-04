require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const WELCOME_CHANNEL_ID = process.env.WELCOME_CHANNEL_ID;
const GUILD_ID = process.env.GUILD_ID;

// Bot ready event
client.once('ready', () => {
  console.log(`✅ Bot is online as ${client.user.tag}`);
  console.log(`📊 Serving ${client.guilds.cache.size} server(s)`);
});

// Member join event
client.on('guildMemberAdd', async (member) => {
  // Only process for your specific server
  if (member.guild.id !== GUILD_ID) return;

  const welcomeChannel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);

  if (!welcomeChannel) {
    console.error('❌ Welcome channel not found!');
    return;
  }

  // Create welcome embed
  const welcomeEmbed = new EmbedBuilder()
    .setColor('#0099ff')
    .setTitle('👋 Welcome to Industrial AI Guild!')
    .setDescription(`Hey ${member}! Welcome to our community of AI and Industrial Automation Engineers.`)
    .addFields(
      {
        name: '📌 Get Started',
        value: 'Introduce yourself in <#introductions> and check out our channels!'
      },
      {
        name: '👥 Member Count',
        value: `You are member #${member.guild.memberCount}`
      }
    )
    .setThumbnail(member.user.displayAvatarURL())
    .setTimestamp()
    .setFooter({ text: 'Industrial AI Guild' });

  try {
    await welcomeChannel.send({ embeds: [welcomeEmbed] });
    console.log(`✅ Welcomed ${member.user.tag}`);
  } catch (error) {
    console.error('❌ Error sending welcome message:', error);
  }
});

// Member leave event
client.on('guildMemberRemove', async (member) => {
  if (member.guild.id !== GUILD_ID) return;

  const welcomeChannel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);

  if (!welcomeChannel) return;

  const goodbyeEmbed = new EmbedBuilder()
    .setColor('#ff0000')
    .setDescription(`👋 **${member.user.tag}** has left the server.`)
    .setTimestamp();

  try {
    await welcomeChannel.send({ embeds: [goodbyeEmbed] });
    console.log(`📤 ${member.user.tag} left the server`);
  } catch (error) {
    console.error('❌ Error sending goodbye message:', error);
  }
});

// Simple ping command example
client.on('messageCreate', async (message) => {
  // Ignore bot messages
  if (message.author.bot) return;

  // Simple ping command
  if (message.content.toLowerCase() === '!ping') {
    const sent = await message.reply('Pinging...');
    const latency = sent.createdTimestamp - message.createdTimestamp;
    sent.edit(`🏓 Pong! Latency: ${latency}ms | API Latency: ${Math.round(client.ws.ping)}ms`);
  }

  // Info command
  if (message.content.toLowerCase() === '!serverinfo') {
    const guild = message.guild;
    const infoEmbed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle(`${guild.name} Server Info`)
      .setThumbnail(guild.iconURL())
      .addFields(
        { name: '👥 Total Members', value: `${guild.memberCount}`, inline: true },
        { name: '📅 Created', value: guild.createdAt.toDateString(), inline: true },
        { name: '👑 Owner', value: `<@${guild.ownerId}>`, inline: true },
      )
      .setTimestamp();

    message.reply({ embeds: [infoEmbed] });
  }
});

// Error handling
client.on('error', error => {
  console.error('❌ Discord client error:', error);
});

// Login
client.login(process.env.DISCORD_TOKEN).catch(error => {
  console.error('❌ Failed to login:', error);
  process.exit(1);
});
