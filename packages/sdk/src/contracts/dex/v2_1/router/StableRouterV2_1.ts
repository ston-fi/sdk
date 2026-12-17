import { toNano } from "@ton/ton";

import { DEX_TYPE } from "../../constants";
import { StablePoolV2_1 } from "../pool/StablePoolV2_1";
import { BaseRouterV2_1 } from "./BaseRouterV2_1";

export class StableRouterV2_1 extends BaseRouterV2_1<StablePoolV2_1> {
  public static readonly dexType = DEX_TYPE.Stable;

  public static override readonly gasConstants = {
    ...BaseRouterV2_1.gasConstants,
    swapJettonToJetton: {
      gasAmount: toNano("0.329"),
      forwardGasAmount: toNano("0.269"),
    },
    swapJettonToTon: {
      gasAmount: toNano("0.329"),
      forwardGasAmount: toNano("0.269"),
    },
    swapTonToJetton: {
      forwardGasAmount: toNano("0.329"),
    },
  };

  protected readonly Pool = StablePoolV2_1;
}
