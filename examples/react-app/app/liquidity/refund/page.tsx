import { LiquidityRefundButton } from "./components/liquidity-refund-button";
import { LiquidityRefundForm } from "./components/liquidity-refund-form";
import { LpAccountDataSection } from "./components/lp-account-data-section";

export default function LiquidityRefundPage() {
  return (
    <section className="mx-auto flex w-full max-w-[500px] flex-col gap-4 pt-4 md:pt-12">
      <div className="flex items-center gap-2">
        <h1 className="mr-auto text-xl leading-8 font-medium">
          Refund liquidity
        </h1>
      </div>
      <LiquidityRefundForm />
      <LpAccountDataSection />
      <LiquidityRefundButton />
    </section>
  );
}
