const bedrock = require('bedrock-protocol')

const bot = bedrock.createClient({
  host: 'EffectSm.aternos.me',
  port: 19132,
  username: 'BotAmigo',
  offline: true
})

bot.on('join', () => {
  console.log('Bot conectado!')
})

bot.on('text', (data) => {
  console.log(data.message)
})

bot.on('close', () => {
  console.log('Bot desconectado!')
})

bot.on('error', (err) => {
  console.log(err.message)
})
