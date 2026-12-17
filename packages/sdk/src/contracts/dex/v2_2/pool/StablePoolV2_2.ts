import type { ContractProvider } from "@ton/ton";

import { DEX_TYPE } from "../../constants";
import { BasePoolV2_2 } from "./BasePoolV2_2";

export class StablePoolV2_2 extends BasePoolV2_2 {
  public static readonly dexType = DEX_TYPE.Stable;

  public override async getPoolData(provider: ContractProvider) {
    const data = await this.implGetPoolData(provider);

    return {
      ...data.commonPoolData,
      amp: data.stack.readBigNumber(),
    };
  }
}
