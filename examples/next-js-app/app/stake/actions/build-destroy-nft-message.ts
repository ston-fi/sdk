"use server";

import { StakeNftItem } from "@ston-fi/stake-sdk";
import type { SendTransactionRequestWithMessages } from "@tonconnect/ui-react";

import { sdkClient } from "@/lib/sdk-client";

export async function buildDestroyNftMessage(
  nftAddress: string,
): Promise<SendTransactionRequestWithMessages["messages"][number]> {
  const nftContract = sdkClient.open(StakeNftItem.create(nftAddress));
  const txParams = await nftContract.getDestroyTxParams();

  return {
    address: txParams.to.toString(),
    amount: txParams.value.toString(),
    payload: txParams.body?.toBoc().toString("base64"),
  };
}
