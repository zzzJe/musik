import { Events } from 'discord.js';
import { execute } from '../commands/play.js';

export function setup_handler(client) {
    client.on(Events.InteractionCreate, async interaction => {
        if (!interaction.isChatInputCommand()) return;
    
        if (interaction.commandName === 'play') {
            await execute(interaction);
        }
    });
}
