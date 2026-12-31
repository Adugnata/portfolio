import { createReadStream } from 'node:fs';
import { mkdir, open, readFile, rename, stat, unlink } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';

const partsDir = 'assets/pdf-parts';
const manifest = JSON.parse(await readFile(join(partsDir, 'manifest.json'), 'utf8'));
const existing = await stat(manifest.target).catch(() => null);
if (existing?.size !== manifest.size) {
    await mkdir(dirname(manifest.target), { recursive: true });
    const temporary = manifest.target + '.tmp';
    const output = await open(temporary, 'w');
    const hash = createHash('sha256');
    try {
        for (const part of manifest.parts) {
            for await (const chunk of createReadStream(join(partsDir, part))) {
                hash.update(chunk);
                await output.writeFile(chunk);
            }
        }
        await output.close();
        if (hash.digest('hex') !== manifest.sha256) throw new Error('PDF checksum mismatch');
        await rename(temporary, manifest.target);
    } catch (error) {
        await output.close().catch(() => {});
        await unlink(temporary).catch(() => {});
        throw error;
    }
}
