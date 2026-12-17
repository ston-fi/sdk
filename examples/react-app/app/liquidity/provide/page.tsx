import { LiquidityProvideButton } from "./components/liquidity-provide-button";
import { LiquidityProvideForm } from "./components/liquidity-provide-form";
import { LiquidityProvideFormHeader } from "./components/liquidity-provide-form-header";
import { LiquidityProvideSimulationPreview } from "./components/liquidity-provide-simulation";

export default function LiquidityProvidePage() {
  return (
    <section className="mx-auto flex w-full max-w-[500px] flex-col gap-4 pt-4 md:pt-12">
      <LiquidityProvideFormHeader />
      <LiquidityProvideForm />
      <LiquidityProvideSimulationPreview />
      <LiquidityProvideButton />
    </section>
  );
}
