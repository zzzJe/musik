import { Client, GatewayIntentBits } from 'discord.js';
import { Player } from 'discord-player';
import { DefaultExtractors } from '@discord-player/extractor';
import { setup_handler } from './setups/commands.js';
import { setup_player } from './setups/player.js';
import './register_commands.js';
import 'dotenv/config';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

const player = new Player(client);
await player.extractors.loadMulti(DefaultExtractors);

setup_handler(client);
setup_player(player);

client.login(process.env.BOT_TOKEN);
