import { setup } from "xstate";

export const reconnectMachine = setup({
  delays: {
    connectTimeout: 10_000,
  },
}).createMachine({
  initial: "waiting",
  states: {
    waiting: {
      after: {
        connectTimeout: {
          target: "notFound",
        },
      },
    },
    notFound: {},
  },
});
