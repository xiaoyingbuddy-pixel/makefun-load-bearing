// Writes one load-bearing excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(dir + '/entry.txt', "I did label it temporary, and I meant it. Then payments started routing through it, so pulling it now isn't cleanup; it's an outage with a commit message.");
