import { DEX_VERSION } from "../../constants";
import { VaultV2, type VaultV2Options } from "../../v2/vault/VaultV2";

export interface VaultV2_1Options extends VaultV2Options {}

export class VaultV2_1 extends VaultV2 {
  public static readonly version: DEX_VERSION = DEX_VERSION.v2_1;
}
