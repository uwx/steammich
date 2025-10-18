import path from 'node:path';
import os from 'node:os';
import {upload} from './asset.js';
import 'dotenv/config';
import { readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';

if (!process.env.STEAM_PATH) {
    console.error('Error: STEAM_PATH environment variable is not set.');
    process.exit(1);
}

const defaultConfigDirectory = path.join(os.homedir(), '.config/immich/');

const users = await readdir(path.join(process.env.STEAM_PATH!, 'userdata'));
for (const user of users) {
    console.log(`Found user: ${user}`);
    
    if (!existsSync(path.join(process.env.STEAM_PATH!, 'userdata', user, '760', 'remote'))) {
        console.log(`No screenshots found, skipping user ${user}`);
        continue;
    }

    const games = await readdir(path.join(process.env.STEAM_PATH!, 'userdata', user, '760', 'remote'));
    for (const game of games) {
        console.log(` Found appid: ${game}`);

        const name = await fetch(`https://store.steampowered.com/api/appdetails/?appids=${game}`)
            .then((response) => response.json())
            .then(async (data) => (data as any)[game]?.data.name);

        console.log(` Game name: ${name}`);

        const screenshots = await readdir(path.join(process.env.STEAM_PATH!, 'userdata', user, '760', 'remote', game, 'screenshots'))
            .then(e => e.filter(f => f.endsWith('.jpg') || f.endsWith('.png')));

        console.log(` Found ${screenshots.length} screenshots for game ${name}, uploading...`);

        await upload(
            screenshots.map(e => path.join(process.env.STEAM_PATH!, 'userdata', user, '760', 'remote', game, 'screenshots', e)),
            {
                configDirectory: defaultConfigDirectory
            },
            {
                concurrency: 4,
                dryRun: false,
                jsonOutput: false,
                watch: false,
                album: false,
                albumName: `Steam Screenshots: ${name}`,
                recursive: false,
                skipHash: false,
                progress: true,
                delete: false,
                includeHidden: true,
            }
        );
    }

}
