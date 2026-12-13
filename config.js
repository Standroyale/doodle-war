// Doodle War website settings. Both parts are OFF until they are ready.
window.DW_CONFIG = {
  // Wallet check: armies unlock by how many tokens a Solana wallet holds. It only READS the balance:
  // it never asks for keys or a seed phrase, never signs and never moves anything.
  wallet: {
    on: false,            // turn on only once the coin exists
    holdersOnly: true,    // only coin holders may fight: while the coin is off, nobody can start a battle
    mint: '',             // the coin's mint address
    symbol: 'tokens',     // shown on the buttons, e.g. 'DOODLE'
    rpc: 'https://api.mainnet-beta.solana.com', // a paid RPC (Helius, QuickNode) is more reliable
    tiers: [1, 1000, 10000, 100000], // tokens needed for 9 / 11 / 13 / 15 soldiers
  },
  // Online ranking: finished runs go to the game's own server (the worker folder), and everyone sees the best players.
  rank: {
    on: true,
    url: 'https://doodle-war-api.doodlewar.workers.dev',
  },
  // Smart drawing reader: Claude looks at each drawing through the game's own server (the worker folder).
  // Off: the game guesses from the shape and reads the move words with a keyword list.
  look: {
    on: false,
    url: '',              // then 'https://doodle-war-api.doodlewar.workers.dev/look'
  },
};
