// Authentication token. Get a token in https://thegraph.market
export const TOKEN: string = process.env.NEXT_PUBLIC_SUBSTREAMS_TOKEN || ""

// Solana mainnet endpoint
export const ENDPOINT = "https://mainnet.sol.streamingfast.io"

// Substreams package. This contains all the Substreams definitions.
export const SPKG = "/pump-fun-substreams-v0.1.0.spkg"
export const MODULE = "map_program_data"