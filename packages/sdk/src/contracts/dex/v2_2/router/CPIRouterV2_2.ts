import { DEX_TYPE } from "../../constants";
import { CPIPoolV2_2 } from "../pool/CPIPoolV2_2";
import { BaseRouterV2_2 } from "./BaseRouterV2_2";

export class CPIRouterV2_2 extends BaseRouterV2_2<CPIPoolV2_2> {
  public static readonly dexType = DEX_TYPE.CPI;

  protected readonly Pool = CPIPoolV2_2;
}
