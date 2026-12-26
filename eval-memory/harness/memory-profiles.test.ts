import { describe, expect, it } from "vitest";

import { buildMemoryConfig } from "./memory-profiles.js";

describe("buildMemoryConfig", () => {
  it.each(["off", "on"] as const)(
    "%s profile keeps the eval agent non-interactive",
    (profile) => {
      const config = buildMemoryConfig(profile, {
        llamaUrl: "http://127.0.0.1:18991",
      });

      expect(config.agent.approvalLevel).toBe(5);
      expect(config.agent).not.toHaveProperty("approvalRequired");
    },
  );
});
