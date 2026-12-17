import { beforeAll, describe, expect, it } from "vitest";

import { setup } from "../../../../test-utils";
import { DEX_VERSION } from "../../constants";
import { LpAccountV2_1 } from "./LpAccountV2_1";

describe("LpAccountV2_1", () => {
  beforeAll(setup);

  describe("version", () => {
    it("should have expected static value", () => {
      expect(LpAccountV2_1.version).toBe(DEX_VERSION.v2_1);
    });
  });
});
