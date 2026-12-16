// Writes the load-bearing excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
const line = "I know it's called temp_fix. It's now the only thing that knows about the bug it's hiding, so pulling it isn't cleanup — it's redeploying the outage.";
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
