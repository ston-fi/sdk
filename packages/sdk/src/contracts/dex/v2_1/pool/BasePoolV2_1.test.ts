import { beforeAll, describe, expect, it, vi } from "vitest";

import { createMockProvider, setup } from "../../../../test-utils";
import { toAddress } from "../../../../utils/toAddress";
import { DEX_VERSION } from "../../constants";
import { LpAccountV2_1 } from "../LpAccount/LpAccountV2_1";
import { BasePoolV2_1 } from "./BasePoolV2_1";

const USER_WALLET_ADDRESS = "UQAQnxLqlX2B6w4jQzzzPWA8eyWZVZBz6Y0D_8noARLOaEAn";
const POOL_ADDRESS = "kQDZVuwLe9I6XjZrnm3txQyEHuV5RcwlSRVHpqiutLsw6HR7"; // TestRED/TestBLUE pool

describe("BasePoolV2_1", () => {
  beforeAll(setup);

  describe("version", () => {
    it("should have expected static value", () => {
      expect(BasePoolV2_1.version).toBe(DEX_VERSION.v2_1);
    });
  });

  describe("getLpAccount", () => {
    const userLpAccountAddress =
      "EQCoVWuDgFWUQTrIQel2W2cpSRRKiJ_O5_gIyC7sOJzWcfJk";

    it("should create LpAccount contract instance with defined address", async () => {
      const contract = BasePoolV2_1.create(POOL_ADDRESS);

      const getLpAccountAddress = vi.spyOn(contract, "getLpAccountAddress");
      getLpAccountAddress.mockResolvedValue(toAddress(userLpAccountAddress));

      const params = {
        ownerAddress: USER_WALLET_ADDRESS,
      };

      const provider = createMockProvider();

      const lpAccount = await contract.getLpAccount(provider, params);

      expect(getLpAccountAddress).toHaveBeenCalledWith(provider, params);
      expect(lpAccount).toBeInstanceOf(LpAccountV2_1);
      expect(lpAccount.address.toString()).toEqual(userLpAccountAddress);
    });
  });
});
