"use client";

import posthog from "posthog-js";

declare global {
  // Prevent double-init during HMR / client transitions
  // eslint-disable-next-line no-var
  var __reachout_posthog_inited__: boolean | undefined;
}

if (typeof window !== "undefined" && !globalThis.__reachout_posthog_inited__) {
  globalThis.__reachout_posthog_inited__ = true;

  try {
    posthog.init("phc_v1zGl740rSRNUNCouxKTzOdK31AIcRRWXNf4VMpfa4y", {
      api_host: "https://us.i.posthog.com",
      defaults: "2025-05-24",
    });
  } catch {
    // Avoid noisy dev-server stderr if the client aborts requests / network resets.
  }
}
