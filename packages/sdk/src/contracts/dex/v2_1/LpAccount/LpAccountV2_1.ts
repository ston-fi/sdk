import { DEX_VERSION } from "../../constants";
import {
  LpAccountV2,
  type LpAccountV2Options,
} from "../../v2/LpAccount/LpAccountV2";

export interface LpAccountV2_1Options extends LpAccountV2Options {}

export class LpAccountV2_1 extends LpAccountV2 {
  public static readonly version: DEX_VERSION = DEX_VERSION.v2_1;
}
