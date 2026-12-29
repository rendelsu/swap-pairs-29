import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const file = readdirSync(input)[0];
process.umask(18);
mkdirSync(output, { mode: 493, recursive: true });
writeFileSync(output + '/' + file.slice(0, -2) + 'out', readFileSync(input + '/' + file, 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));