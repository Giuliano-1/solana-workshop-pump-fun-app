# Pump.fun JS Substreams Application

JS App for plotting Pump.fun token price data.

This is a NextJS sample application using the **Substream JS** library to consume data from the **Pump.fun program in Solana Mainnet**.

The application is getting all the `TradeEvent` objects from the [Pump.fun Substreams](https://substreams.dev/packages/pump-fun-substreams/v0.1.0) package.

In this directory you can find an example of a NextJS application using the Substreams JS library with Typescript.

The application uses the basic template provided by the [create-next-app](https://nextjs.org/docs/pages/api-reference/create-next-app) utility.

## Getting Started

1. Install the dependencies:

```bash
npm install
```

2. Set your Substreams API token (get it from https://thegraph.market):
   - Option A: Set the environment variable `SUBSTREAMS_TOKEN`
   - Option B: The app will prompt you to enter the token when you run it

```bash
export SUBSTREAMS_TOKEN="your-token-here"
```

3. Run the application:

```bash
npm run dev
```

The application will be now available at the specified port.

## Understanding the Code

1. All the code related to Substreams is in the `substreams` directory. The `startSubstreams` function of the `main.js` file contains the entrypoint of the Substreams logic.

1. The `startSubstreams` function expects several handlers (i.e. functions), which are defined in the `types.ts` file. Every function handles a different response type sent by the Substreams provider:

- `BlockScopedDataHandler`: executed when a new block is sent from the Substreams provider.
- `BlockUndoSignalHandler`: executed after a fork has happened.
- `ModuleProgressHandler`: executed when a new progress message is sent.

```javascript
export type BlockScopedDataHandler = (response: BlockScopedData, registry: IMessageTypeRegistry) => Promise<void>;
export type BlockUndoSignalHandler = (response: BlockUndoSignal) => Promise<void>;
export type ModuleProgressHandler = (response: ModulesProgress) => Promise<void>;
```

You can get more information about the different messages sent by the Substreams provider [in the docs](https://substreams.streamingfast.io/documentation/consume/reliability-guarantees).