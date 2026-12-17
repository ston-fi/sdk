import { Address } from "@ton/ton";
import { beforeAll, describe, expect, it } from "vitest";

import {
  createMockProviderFromSnapshot,
  createProviderSnapshot,
  setup,
} from "../../../../test-utils";
import { DEX_VERSION } from "../../constants";
import { BasePoolV2_1 } from "../pool/BasePoolV2_1";
import { VaultV2_1 } from "../vault/VaultV2_1";
import { BaseRouterV2_1 as AbstractBaseRouterV2_1 } from "./BaseRouterV2_1";

class BaseRouterV2_1 extends AbstractBaseRouterV2_1<BasePoolV2_1> {
  protected readonly Pool = BasePoolV2_1;
}

const USER_WALLET_ADDRESS = "UQAQnxLqlX2B6w4jQzzzPWA8eyWZVZBz6Y0D_8noARLOaEAn";
const ROUTER_ADDRESS = "kQALh-JBBIKK7gr0o4AVf9JZnEsFndqO0qTCyT-D-yBsWk0v";
const OFFER_JETTON_ADDRESS = "kQDLvsZol3juZyOAVG8tWsJntOxeEZWEaWCbbSjYakQpuYN5"; // TestRED
const ASK_JETTON_ADDRESS = "kQB_TOJSB7q3-Jm1O8s0jKFtqLElZDPjATs5uJGsujcjznq3"; // TestBLUE

describe("BaseRouterV2_1", () => {
  beforeAll(setup);

  describe("version", () => {
    it("should have expected static value", () => {
      expect(BaseRouterV2_1.version).toBe(DEX_VERSION.v2_1);
    });
  });

  describe("getPool", () => {
    it("should return Pool instance for existing pair", async () => {
      const provider = createMockProviderFromSnapshot((address, method) => {
        if (
          address === Address.normalize(ROUTER_ADDRESS) &&
          method === "get_pool_address"
        ) {
          return createProviderSnapshot().cell(
            "te6cckEBAQEAJAAAQ4AbKt2Bb3pHS8bNc829uKGQg9yvKLmEqSKo9NUV1pdmHRDqCLOi",
          );
        }

        if (
          address === Address.normalize(OFFER_JETTON_ADDRESS) &&
          method === "get_wallet_address"
        ) {
          return createProviderSnapshot().cell(
            "te6cckEBAQEAJAAAQ4AbODBzUaSK5j0GzCBQi97jKeks860gYcTemIQLL7ZKxZD8mj8B",
          );
        }

        if (
          address === Address.normalize(ASK_JETTON_ADDRESS) &&
          method === "get_wallet_address"
        ) {
          return createProviderSnapshot().cell(
            "te6cckEBAQEAJAAAQ4AOHVtw9k5i6efu1Ofm2mbqbMyLChv0FZFYxaypjToz1nAgGr6p",
          );
        }

        throw new Error(`Unexpected call: ${address} ${method}`);
      });

      const contract = provider.open(BaseRouterV2_1.create(ROUTER_ADDRESS));

      const pool = await contract.getPool({
        token0: OFFER_JETTON_ADDRESS,
        token1: ASK_JETTON_ADDRESS,
      });

      expect(pool).toBeInstanceOf(BasePoolV2_1);
    });
  });

  describe("getVault", () => {
    it("should return Vault instance for user and tokenMinter", async () => {
      const snapshot = createProviderSnapshot().cell(
        "te6cckEBAQEAJAAAQ4APnbYFk/sHIc85nyovU2iRke85JwO8rxYn6ilYMKhtfzAcWMdK",
      );
      const provider = createMockProviderFromSnapshot(snapshot);

      const contract = provider.open(BaseRouterV2_1.create(ROUTER_ADDRESS));

      const vault = await contract.getVault({
        user: USER_WALLET_ADDRESS,
        tokenMinter: OFFER_JETTON_ADDRESS,
      });

      expect(vault).toBeInstanceOf(VaultV2_1);
    });
  });
});
