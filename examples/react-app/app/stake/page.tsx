"use client";

import { WalletGuard } from "@/components/wallet-guard";

import { NftList } from "./components/nft-list";
import { StakeForm } from "./components/stake-form";
import { StakeNftStatus } from "./constants";
import { StakeFormProvider } from "./providers/stake-form";

export default function StakePage() {
  return (
    <>
      <div className="mx-auto w-full max-w-[500px] space-y-4">
        <h1 className="mr-auto text-xl leading-8 font-medium">
          Stake your STON
        </h1>
        <StakeFormProvider>
          <StakeForm />
        </StakeFormProvider>
      </div>

      <WalletGuard
        fallback={
          <p className="text-center text-lg">
            Connect your wallet to see your NFTs.
          </p>
        }
      >
        <div className="space-y-4 text-lg">
          <h2>Active NFTs</h2>
          <NftList
            nftSelector={(nfts) =>
              nfts
                .filter((nft) => nft.status === StakeNftStatus.Active)
                .sort(
                  (a, b) =>
                    a.minUnstakingTimestamp.getTime() -
                    b.minUnstakingTimestamp.getTime(),
                )
            }
          />
        </div>

        <div className="space-y-4 text-lg">
          <h3>Unstaked NFTs</h3>
          <NftList
            nftSelector={(nfts) =>
              nfts
                .filter((nft) => nft.status === StakeNftStatus.Unstaked)
                .sort(
                  (a, b) =>
                    (a.unstakeTimestamp?.getTime() ?? 0) -
                    (b.unstakeTimestamp?.getTime() ?? 0),
                )
            }
          />
        </div>
      </WalletGuard>
    </>
  );
}
