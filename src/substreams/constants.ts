import * as readline from 'readline';

function getTokenFromEnvOrPrompt(): string {
  const envToken = process.env.SUBSTREAMS_TOKEN;
  if (envToken) {
    return envToken;
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question('Please enter your Substreams token (get it from https://thegraph.market): ', (token) => {
      rl.close();
      resolve(token.trim());
    });
  }) as any;
}

// Authentication token. Get a token in https://thegraph.market
export const TOKEN: string = getTokenFromEnvOrPrompt()

// Solana mainnet endpoint
export const ENDPOINT = "https://mainnet.sol.streamingfast.io"

// Substreams package. This contains all the Substreams definitions.
export const SPKG = "/pump-fun-substreams-v0.1.0.spkg"
export const MODULE = "map_program_data"