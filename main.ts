import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });

import { join } from 'node:path';

const THE_TEXT =
  'The last $100 buys a $100 gift card for the local shelter, which gives me a meal now and, from its refund, a bus pass to take someone who has one to another meal, because no one should eat alone and the card is the only way to prove I have enough.';

writeFileSync(join(dir, 'entry.txt'), THE_TEXT, 'utf8'); // the entry