import { SlashCommandBuilder } from 'discord.js';
import { useMainPlayer, QueryType } from 'discord-player';

export const command = new SlashCommandBuilder()
    .setName('play')
    .setDescription('Play a music!')
    .addStringOption(option =>
        option.setName('query')
            .setDescription('Entry song name or url')
            .setRequired(true)
    );

export async function execute(interaction) {
    const player = useMainPlayer(); // get player instance
    const channel = interaction.member.voice.channel;
    
    if (!channel) return interaction.reply('You are not connected to a voice channel!');
    if (!channel.joinable) return interaction.reply('I cannot join channel due to permission issue!');

    const query = interaction.options.getString('query', true);

    await interaction.deferReply();

    try {
        const { track } = await player.play(channel, query, {
            nodeOptions: {
                // nodeOptions are the options for guild node (aka your queue in simple word)
                metadata: interaction, // we can access this metadata object using queue.metadata later on
            },
            searchEngine: QueryType.AUTO,
        });

        return interaction.followUp(`**${track.cleanTitle}** enqueued!`);
    } catch (e) {
        // let's return error if something failed
        return interaction.followUp(`Something went wrong: ${e}`);
    }
}
