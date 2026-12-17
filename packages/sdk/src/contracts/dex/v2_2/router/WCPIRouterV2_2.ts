import { toNano } from "@ton/ton";

import { DEX_TYPE } from "../../constants";
import { WCPIPoolV2_2 } from "../pool/WCPIPoolV2_2";
import { BaseRouterV2_2 } from "./BaseRouterV2_2";

export class WCPIRouterV2_2 extends BaseRouterV2_2<WCPIPoolV2_2> {
  public static readonly dexType = DEX_TYPE.WCPI;

  public static override readonly gasConstants = {
    ...BaseRouterV2_2.gasConstants,
    swapJettonToJetton: {
      gasAmount: toNano("0.319"),
      forwardGasAmount: toNano("0.259"),
    },
    swapJettonToTon: {
      gasAmount: toNano("0.319"),
      forwardGasAmount: toNano("0.259"),
    },
    swapTonToJetton: {
      forwardGasAmount: toNano("0.319"),
    },
  };

  protected readonly Pool = WCPIPoolV2_2;
}
