import { beforeAll, describe, expect, it } from "vitest";

import {
  createMockProviderFromSnapshot,
  createProviderSnapshot,
  setup,
} from "../../../../test-utils";
import { DEX_TYPE, DEX_VERSION } from "../../constants";
import { WStablePoolV2_1 } from "../pool/WStablePoolV2_1";
import { WStableRouterV2_1 } from "./WStableRouterV2_1";

const ROUTER_ADDRESS = "kQALh-JBBIKK7gr0o4AVf9JZnEsFndqO0qTCyT-D-yBsWk0v";
const OFFER_JETTON_ADDRESS = "kQDLvsZol3juZyOAVG8tWsJntOxeEZWEaWCbbSjYakQpuYN5"; // TestRED
const ASK_JETTON_ADDRESS = "kQB_TOJSB7q3-Jm1O8s0jKFtqLElZDPjATs5uJGsujcjznq3"; // TestBLUE

describe("WStableRouterV2_1", () => {
  beforeAll(setup);

  describe("version", () => {
    it("should have expected static value", () => {
      expect(WStableRouterV2_1.version).toBe(DEX_VERSION.v2_1);
    });
  });

  describe("dexType", () => {
    it("should have expected static value", () => {
      expect(WStableRouterV2_1.dexType).toBe(DEX_TYPE.WStable);
    });
  });

  describe("getPool", () => {
    it("should return the matching pool instance", async () => {
      const snapshot = createProviderSnapshot().cell(
        "te6cckEBAQEAJAAAQ4AbKt2Bb3pHS8bNc829uKGQg9yvKLmEqSKo9NUV1pdmHRDqCLOi",
      );
      const provider = createMockProviderFromSnapshot(snapshot);
      const router = provider.open(WStableRouterV2_1.create(ROUTER_ADDRESS));

      const pool = await router.getPool({
        token0: OFFER_JETTON_ADDRESS,
        token1: ASK_JETTON_ADDRESS,
      });

      expect(pool).toBeInstanceOf(WStablePoolV2_1);
    });
  });
});
