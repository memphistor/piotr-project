import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const svg = readFileSync(`${root}/public/og-image.svg`);
await sharp(svg).resize(1200, 630).png().toFile(`${root}/public/og-image.png`);
console.log("Rendered public/og-image.png");