import { REST, Routes } from 'discord.js';
import { command } from './commands/play.js';
import 'dotenv/config';

const commands = [command.toJSON()];

const rest = new REST({ version: '10' }).setToken(process.env.BOT_TOKEN);

try {
    console.log(`Registering ${commands.length} commands...`);

    await rest.put(
        Routes.applicationGuildCommands(process.env.APPLICATION_ID, process.env.TEST_GUILD_ID),
        { body: commands },
    );

    console.log('Register success!');
} catch (error) {
    console.error(`Register failed!\n${error}`);
}
