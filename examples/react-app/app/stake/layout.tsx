import { Suspense } from "react";

import {
  StakingStatsContent,
  StakingStatsFallback,
} from "./components/stake-stats";

export default function StakeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto flex w-full max-w-[900px] flex-col gap-4">
      <div className="my-12">
        <Suspense fallback={<StakingStatsFallback />}>
          <StakingStatsContent />
        </Suspense>
      </div>
      {children}
    </section>
  );
}
