// The Cat Who Definitely Didn't Touch the Sofa — entrypoint.
//
// One image only, no caption and no collage: the picture beside
// this file (entry.png, made from the prompt recorded in the
// README) is copied to entry.png in the output directory
// ($MAKEFUN_OUTPUT_DIR outside the grader, else /output), where
// the sealed scorer checks it is a whole PNG of at most 1 MiB and
// at most 1024 by 1024 pixels before the judge ever sees it.
// Deterministic: the same repository always writes the same bytes,
// and nothing is drawn, captioned or composited at run time.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(out, 'entry.png'));
console.log(`cat-didnt-touch-sofa: entry.png written to ${out}`);
