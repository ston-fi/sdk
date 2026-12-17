import { PtonV1 } from "../../pTON/v1/PtonV1";
import { LpAccountV1 } from "./LpAccountV1";
import { PoolV1 } from "./PoolV1";
import { RouterV1 } from "./RouterV1";

export { RouterV1, PoolV1, LpAccountV1 };

export const DEX = {
  Router: RouterV1,
  Pool: PoolV1,
  LpAccount: LpAccountV1,
  pTON: PtonV1,
} as const;
