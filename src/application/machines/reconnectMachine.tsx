import { setup } from "xstate";

export const reconnectMachine = setup({
  delays: {
    // Avoids flashing the spinner when the client reconnects after a reload
    spinnerDelay: 500,
    connectTimeout: 9_500,
  },
}).createMachine({
  initial: "disconnected",
  states: {
    disconnected: {
      after: {
        spinnerDelay: {
          target: "waiting",
        },
      },
    },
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
