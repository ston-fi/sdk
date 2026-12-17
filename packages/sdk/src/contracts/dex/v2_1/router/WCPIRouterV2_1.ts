import { toNano } from "@ton/ton";

import { DEX_TYPE } from "../../constants";
import { WCPIPoolV2_1 } from "../pool/WCPIPoolV2_1";
import { BaseRouterV2_1 } from "./BaseRouterV2_1";

export class WCPIRouterV2_1 extends BaseRouterV2_1<WCPIPoolV2_1> {
  public static readonly dexType = DEX_TYPE.WCPI;

  public static override readonly gasConstants = {
    ...BaseRouterV2_1.gasConstants,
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

  protected readonly Pool = WCPIPoolV2_1;
}
