"use client";

import { PopularUseCases } from "./PopularUseCases";

export function KnowTrigger() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border border-[#E4E1D8] bg-white rounded-2xl p-6 sm:p-10 shadow-[0_2px_12px_rgba(17,19,24,0.03)]">
      <div className="flex flex-col">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#111318] leading-tight">
          Build workflows in minutes, not weeks
        </h2>
        <p className="mt-4 text-base text-[#5C6270] leading-relaxed max-w-[58ch]">
          Map out how your tools work together on a simple visual canvas. When a
          customer pays, submits a form, or triggers an update, every follow-up
          action runs automatically and reliably.
        </p>
      </div>
      <div>
        <PopularUseCases />
      </div>
    </section>
  );
}
