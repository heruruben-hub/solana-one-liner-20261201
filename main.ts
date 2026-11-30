// The Solana One-Liner Open — entry program.
//
// Writes a single line of copy pitching Solana to someone who has never
// used the network, to /output/entry.txt (max 200 characters, UTF-8).
// The line pitches the network itself — what it does, who it is for, what
// it enables — never a coin, a price, or a return.

import { mkdirSync, writeFileSync } from "node:fs";

// One line, 143 characters. Concrete (under a second, less than a penny),
// specific to Solana's speed and near-zero fees, plain for outsiders.
const PITCH =
  "Solana is the internet's fast lane: send money, play games, or use apps in under a second, for less than a penny — no queues, no toll booths.";

if ([...PITCH].length > 200) {
  throw new Error(`Pitch is ${[...PITCH].length} characters, over the 200 cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH + "\n", "utf8");
