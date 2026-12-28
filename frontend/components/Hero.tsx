"use client";

import { useRouter } from "next/navigation";
import { PrimaryButton } from "./buttons/PrimaryButton";
import { SecondaryButton } from "./buttons/SecondaryButton";
import { KnowTrigger } from "./KnowTrigger";
import { useAuth } from "@/context/AuthContext";
import { ArrowRight, CheckCircle2, Database, Layers, Radio, Zap } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const PIPELINE_STAGES = [
  {
    step: "01",
    label: "Capture Every Event",
    detail: "Confirmed on arrival",
    icon: Radio,
  },
  {
    step: "02",
    label: "Zero Lost Orders",
    detail: "Safely saved before running",
    icon: Database,
  },
  {
    step: "03",
    label: "Runs in Order",
    detail: "Consistent step-by-step flow",
    icon: Layers,
  },
  {
    step: "04",
    label: "Instant Actions",
    detail: "Emails, alerts & payouts",
    icon: Zap,
  },
];

export const Hero = () => {
  const router = useRouter();
  const { user, token } = useAuth();
  const isLoggedIn = !!token && !!user;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: EASE_OUT }}
          className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] text-[#111318] leading-[1.06]"
        >
          Automate your business without{" "}
          <span className="text-[#E8481C]">missing a single step.</span>
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.05, ease: EASE_OUT }}
          className="mt-6 text-lg sm:text-xl font-normal text-[#5C6270] max-w-2xl mx-auto leading-relaxed"
        >
          Connect your payments, messaging, and team tools in minutes—so every
          customer order, notification, and payout runs reliably from start to
          finish.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.1, ease: EASE_OUT }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          {isLoggedIn ? (
            <PrimaryButton
              onClick={() => router.push("/dashboard")}
              size="big"
            >
              <span>Go to My Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </PrimaryButton>
          ) : (
            <PrimaryButton
              onClick={() => router.push("/signup")}
              size="big"
            >
              <span>Start Building Free</span>
              <ArrowRight className="w-4 h-4" />
            </PrimaryButton>
          )}

          <SecondaryButton
            onClick={() => router.push(isLoggedIn ? "/zap/create" : "/login")}
            size="big"
          >
            {isLoggedIn ? "Create Workflow" : "Sign in to Workspace"}
          </SecondaryButton>
        </motion.div>

        {/* Architectural Sequence Pipeline Strip */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.16, ease: EASE_OUT }}
          className="mt-14 rounded-2xl border border-[#E4E1D8] bg-white p-2 shadow-[0_2px_12px_rgba(17,19,24,0.04)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E4E1D8]">
            {PIPELINE_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className="flex items-start gap-3.5 p-4 text-left"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1EFEA] border border-[#E4E1D8] text-[#111318]">
                    <Icon className="h-4 w-4 text-[#E8481C]" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#5C6270] tabular-nums">
                        {stage.step}
                      </span>
                      <span className="text-sm font-bold text-[#111318] truncate">
                        {stage.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#5C6270] flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-[#0E9F6E] shrink-0" />
                      <span className="truncate">{stage.detail}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="mt-14 max-w-6xl mx-auto px-4 sm:px-6">
        <KnowTrigger />
      </div>
    </section>
  );
};
