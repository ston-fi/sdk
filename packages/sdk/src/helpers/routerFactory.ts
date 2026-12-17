import type { RouterInfo } from "@ston-fi/api";

import type { DEX_TYPE } from "../contracts/dex";
import { dexFactory } from "./dexFactory";

/**
 * Returns an instance of the router contract for the given version, address and type.
 * Useful for creating a router based on the API information about the router.
 * Throws if the version or type is not supported.
 *
 * @param {Address | string} routerInfo.address - The address of the router.
 * @param {number} routerInfo.majorVersion - The major version of the router.
 * @param {number} routerInfo.minorVersion - The minorVersion version of the router.
 * @param {string | undefined} routerInfo.routerType - The type of router.
 *
 * @returns {Router} The instance of the router contract.
 */
export function routerFactory(
  routerInfo: Pick<RouterInfo, "address" | "majorVersion" | "minorVersion"> & {
    routerType?: RouterInfo["routerType"] | DEX_TYPE;
  },
) {
  const { Router } = dexFactory(routerInfo);

  return Router.create(routerInfo.address);
}
