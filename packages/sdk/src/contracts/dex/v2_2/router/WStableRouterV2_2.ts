import { toNano } from "@ton/ton";

import { DEX_TYPE } from "../../constants";
import { WStablePoolV2_2 } from "../pool/WStablePoolV2_2";
import { BaseRouterV2_2 } from "./BaseRouterV2_2";

export class WStableRouterV2_2 extends BaseRouterV2_2<WStablePoolV2_2> {
  public static readonly dexType = DEX_TYPE.WStable;

  public static override readonly gasConstants = {
    ...BaseRouterV2_2.gasConstants,
    swapJettonToJetton: {
      gasAmount: toNano("0.479"),
      forwardGasAmount: toNano("0.419"),
    },
    swapJettonToTon: {
      gasAmount: toNano("0.479"),
      forwardGasAmount: toNano("0.419"),
    },
    swapTonToJetton: {
      forwardGasAmount: toNano("0.479"),
    },
  };

  protected readonly Pool = WStablePoolV2_2;
}
