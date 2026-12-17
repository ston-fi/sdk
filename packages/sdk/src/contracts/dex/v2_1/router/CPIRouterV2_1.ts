import { DEX_TYPE } from "../../constants";
import { CPIPoolV2_1 } from "../pool/CPIPoolV2_1";
import { BaseRouterV2_1 } from "./BaseRouterV2_1";

export class CPIRouterV2_1 extends BaseRouterV2_1<CPIPoolV2_1> {
  public static readonly dexType = DEX_TYPE.CPI;

  protected readonly Pool = CPIPoolV2_1;
}
