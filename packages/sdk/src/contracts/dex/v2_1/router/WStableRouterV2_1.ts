import { toNano } from "@ton/ton";

import { DEX_TYPE } from "../../constants";
import { WStablePoolV2_1 } from "../pool/WStablePoolV2_1";
import { BaseRouterV2_1 } from "./BaseRouterV2_1";

export class WStableRouterV2_1 extends BaseRouterV2_1<WStablePoolV2_1> {
  public static readonly dexType = DEX_TYPE.WStable;

  public static override readonly gasConstants = {
    ...BaseRouterV2_1.gasConstants,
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

  protected readonly Pool = WStablePoolV2_1;
}
