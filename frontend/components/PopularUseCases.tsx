"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Webhook,
  Mail,
  Coins,
  FolderPlus,
  FileText,
  Sparkles,
  Package,
  GitPullRequest,
  MessageSquare,
  Activity,
  Bell,
  Briefcase,
} from "lucide-react";

const USE_CASES = [
  { icon: Webhook, title: "Send an instant receipt when a payment completes" },
  { icon: Mail, title: "Confirm payouts automatically with email notifications" },
  { icon: Bell, title: "Notify Telegram when account balances change" },
  { icon: FolderPlus, title: "Create a dedicated client folder on new signup" },
  { icon: FileText, title: "Archive paid invoices and notify your finance team" },
  { icon: Sparkles, title: "Summarize customer form responses into Notion" },
  { icon: Package, title: "Generate shipping labels as soon as an order is paid" },
  { icon: GitPullRequest, title: "Update project trackers when work is approved" },
  { icon: MessageSquare, title: "Post new applicant alerts to your hiring channel" },
  { icon: Activity, title: "Alert support immediately on urgent customer tickets" },
  { icon: Briefcase, title: "Route new sales leads into Slack in real time" },
  { icon: Coins, title: "Automate scheduled payouts with full audit history" },
];

const DUPLICATED = [...USE_CASES, ...USE_CASES];

export function PopularUseCases() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="rounded-xl border border-[#E4E1D8] bg-[#F8F7F4] p-6 overflow-hidden">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#111318]">
          Popular Sequences
        </h3>
        <span className="font-mono text-[11px] text-[#5C6270] tabular-nums">
          {USE_CASES.length} templates
        </span>
      </div>

      {shouldReduceMotion ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {USE_CASES.slice(0, 4).map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <div
                key={index}
                className="rounded-xl border border-[#E4E1D8] bg-white p-4 flex items-start gap-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1EFEA] text-[#E8481C]">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <p className="text-xs font-medium text-[#111318] leading-snug">
                  {useCase.title}
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <motion.div
            className="flex gap-3 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 28,
              ease: "linear",
            }}
          >
            {DUPLICATED.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <div
                  key={index}
                  className="w-[220px] shrink-0 rounded-xl border border-[#E4E1D8] bg-white p-4 flex flex-col gap-3 shadow-[0_1px_2px_rgba(17,19,24,0.03)]"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1EFEA] text-[#E8481C]">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <p className="text-xs font-semibold text-[#111318] leading-snug">
                    {useCase.title}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      )}
    </div>
  );
}
