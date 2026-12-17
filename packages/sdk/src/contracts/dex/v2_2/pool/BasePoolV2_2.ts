import { DEX_VERSION } from "../../constants";
import { BasePoolV2, type BasePoolV2Options } from "../../v2/pool/BasePoolV2";
import { LpAccountV2_2 } from "../LpAccount/LpAccountV2_2";

export interface BasePoolV2_2Options extends BasePoolV2Options {}

export class BasePoolV2_2 extends BasePoolV2<LpAccountV2_2> {
  public static readonly version: DEX_VERSION = DEX_VERSION.v2_2;

  protected readonly LpAccount = LpAccountV2_2;
}
