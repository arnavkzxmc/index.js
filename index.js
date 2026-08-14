const mineflayer = require('mineflayer');
const express = require('express');

// Express Keep-Alive Server
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Minecraft 24/7 Bot is ONLINE!');
});

app.listen(PORT, () => {
  console.log(`[HTTP] Keep-alive server running on port ${PORT}`);
});

// Bot Configuration
const config = {
  host: process.env.MC_HOST,
  port: parseInt(process.env.MC_PORT) || 25565,
  username: process.env.MC_USERNAME || 'AFK_Guard_247',
  version: process.env.MC_VERSION || false,
};

function createBot() {
  console.log(`[BOT] Connecting to ${config.host}:${config.port}...`);

  const bot = mineflayer.createBot({
    host: config.host,
    port: config.port,
    username: config.username,
    version: config.version,
  });

  bot.on('spawn', () => {
    console.log(`[SUCCESS] Bot "${bot.username}" joined the server.`);

    // Anti-AFK Routine
    setInterval(() => {
      if (bot && bot.entity) {
        bot.setControlState('jump', true);
        setTimeout(() => bot.setControlState('jump', false), 350);

        const yaw = Math.random() * Math.PI * 2 - Math.PI;
        const pitch = (Math.random() - 0.5) * Math.PI;
        bot.look(yaw, pitch, true);
      }
    }, 30000);
  });

  bot.on('chat', (username, message) => {
    if (username === bot.username) return;
    console.log(`[CHAT] <${username}> ${message}`);
  });

  bot.on('kicked', (reason) => console.log(`[KICKED] Reason: ${reason}`));
  bot.on('error', (err) => console.error(`[ERROR] ${err.message}`));

  bot.on('end', () => {
    console.log('[DISCONNECTED] Reconnecting in 15 seconds...');
    setTimeout(createBot, 15000);
  });
}

createBot();
