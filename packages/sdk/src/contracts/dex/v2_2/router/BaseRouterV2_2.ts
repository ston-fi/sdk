import { DEX_VERSION } from "../../constants";
import type { BasePoolV2 } from "../../v2/pool/BasePoolV2";
import {
  BaseRouterV2,
  type BaseRouterV2Options,
} from "../../v2/router/BaseRouterV2";
import { VaultV2_2 } from "../vault/VaultV2_2";

export interface BaseRouterV2_2Options extends BaseRouterV2Options {}

export abstract class BaseRouterV2_2<
  TPool extends BasePoolV2,
> extends BaseRouterV2<TPool, VaultV2_2> {
  public static readonly version: DEX_VERSION = DEX_VERSION.v2_2;

  protected readonly Vault = VaultV2_2;
}
