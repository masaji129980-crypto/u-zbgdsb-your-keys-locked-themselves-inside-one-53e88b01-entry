// Your Keys Locked Themselves Inside - One-Sentence Excuse
//
// A tiny Node 22 program (standard library only) that writes exactly one
// line — the keys' own first-person excuse — to /output/entry.txt.
// For local testing the output path can be overridden with MAKEFUN_OUTPUT.
//
// The line: first-person keys voice, one concrete everyday detail (the spare
// key under the doormat, which hasn't worked a day in three years), and the
// punchline landing at the very end: tonight the lazy spare finally does its
// one job while you stand in the rain.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const line =
  'I locked us in on purpose because the spare key under the doormat hasn\'t worked a day in three years, so tonight I let it do its one job while you stand in the rain.';

const out = process.env.MAKEFUN_OUTPUT ?? '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + '\n');
