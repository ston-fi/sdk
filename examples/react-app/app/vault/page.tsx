"use client";

import { Card } from "@/components/ui/card";
import { WalletGuard } from "@/components/wallet-guard";

import { VaultClaimParamsForm } from "./components/vault-claim-params-form";
import { VaultList } from "./components/vault-list";
import { VaultClaimParamsProvider } from "./providers";

export default function VaultPage() {
  return (
    <section className="mx-auto flex w-full max-w-[800px] flex-col gap-4 pt-4 md:pt-12">
      <section className="spaced-x-2">
        <h1 className="w-full text-xl font-medium">Vault</h1>
        <p>
          Read more about the vault contract in the{" "}
          <a
            className="text-primary underline"
            href="https://docs.ston.fi/docs/developer-section/api-reference-v2/vault"
            target="_blank noopener noreferrer"
          >
            documentation
          </a>
        </p>
      </section>

      <WalletGuard fallback={<VaultPageContentWithoutWallet />}>
        <VaultPageContentWithWallet />
      </WalletGuard>
    </section>
  );
}

function VaultPageContentWithWallet() {
  return (
    <VaultClaimParamsProvider>
      <VaultClaimParamsForm />
      <VaultList />
    </VaultClaimParamsProvider>
  );
}

function VaultPageContentWithoutWallet() {
  return (
    <Card className="flex h-[290px] w-full items-center justify-center">
      Please connect your wallet first
    </Card>
  );
}
