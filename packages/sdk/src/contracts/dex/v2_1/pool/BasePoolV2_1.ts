import { DEX_VERSION } from "../../constants";
import { BasePoolV2, type BasePoolV2Options } from "../../v2/pool/BasePoolV2";
import { LpAccountV2_1 } from "../LpAccount/LpAccountV2_1";

export interface BasePoolV2_1Options extends BasePoolV2Options {}

export class BasePoolV2_1 extends BasePoolV2<LpAccountV2_1> {
  public static readonly version: DEX_VERSION = DEX_VERSION.v2_1;

  protected readonly LpAccount = LpAccountV2_1;
}
