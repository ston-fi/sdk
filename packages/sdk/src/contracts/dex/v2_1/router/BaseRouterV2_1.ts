import { DEX_VERSION } from "../../constants";
import type { BasePoolV2 } from "../../v2/pool/BasePoolV2";
import {
  BaseRouterV2,
  type BaseRouterV2Options,
} from "../../v2/router/BaseRouterV2";
import { VaultV2_1 } from "../vault/VaultV2_1";

export interface BaseRouterV2_1Options extends BaseRouterV2Options {}

export abstract class BaseRouterV2_1<
  TPool extends BasePoolV2,
> extends BaseRouterV2<TPool, VaultV2_1> {
  public static readonly version: DEX_VERSION = DEX_VERSION.v2_1;

  protected readonly Vault = VaultV2_1;
}
