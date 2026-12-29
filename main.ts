import { chmodSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputFile = readdirSync(inputDirectory)[0];
const text = readFileSync(join(inputDirectory, inputFile), "utf8");
const lines = text.split("\n");
const swappedLines = lines.map((line) => line.replace(/(.)(.)/gus, "$2$1"));
const result = swappedLines.join("\n");
const outputFile = inputFile.replace(/\.in$/, ".out");
const outputPath = join(outputDirectory, outputFile);
process.umask(0o022);
mkdirSync(outputDirectory, { recursive: true, mode: 0o755 });
writeFileSync(outputPath, result);
chmodSync(outputPath, 0o644);
