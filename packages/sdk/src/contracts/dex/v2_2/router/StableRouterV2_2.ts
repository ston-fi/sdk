import { toNano } from "@ton/ton";

import { DEX_TYPE } from "../../constants";
import { StablePoolV2_2 } from "../pool/StablePoolV2_2";
import { BaseRouterV2_2 } from "./BaseRouterV2_2";

export class StableRouterV2_2 extends BaseRouterV2_2<StablePoolV2_2> {
  public static readonly dexType = DEX_TYPE.Stable;

  public static override readonly gasConstants = {
    ...BaseRouterV2_2.gasConstants,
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

  protected readonly Pool = StablePoolV2_2;
}
