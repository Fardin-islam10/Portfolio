import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";
import { writeFile } from "node:fs/promises";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const input = join(root, "src", "app", "icon.svg");
const output = join(root, "src", "app", "favicon.ico");

const png = await sharp(input).resize(32, 32).png().toBuffer();

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);

const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0);
entry.writeUInt8(32, 1);
entry.writeUInt8(0, 2);
entry.writeUInt8(0, 3);
entry.writeUInt16LE(1, 4);
entry.writeUInt16LE(32, 6);
entry.writeUInt32LE(png.length, 8);
entry.writeUInt32LE(22, 12);

await writeFile(output, Buffer.concat([header, entry, png]));
console.log(`favicon.ico written → ${output}`);