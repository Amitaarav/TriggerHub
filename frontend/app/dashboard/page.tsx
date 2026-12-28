"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Appbar } from "@/components/Appbar";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { BACKEND_URL, HOOKS_URL } from "../config";
import authAxios from "@/utils/authAxios";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { showCopied, showError } from "@/lib/toast";
import { ZapCardSkeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { motion, useReducedMotion } from "motion/react";
import {
  Plus,
  Search,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Zap,
  CheckCircle2,
} from "lucide-react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

interface ZapItem {
  id: string;
  triggerId: string;
  userId: number;
  actions: {
    id: string;
    zapId: string;
    actionId: string;
    sortingOrder: number;
    type: {
      id: string;
      name: string;
      image: string;
    };
  }[];
  trigger: {
    id: string;
    zapId: string;
    triggerId: string;
    type: {
      id: string;
      name: string;
      image: string;
    };
  };
  createdAt?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { token, isLoading: authLoading, user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [zaps, setZaps] = useState<ZapItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const fetchZaps = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await authAxios.get(`${BACKEND_URL}/api/v1/zap`);
      const data = response.data;
      let loadedZaps: ZapItem[] = [];
      if (Array.isArray(data?.zaps)) {
        loadedZaps = data.zaps;
      } else if (data?.zap) {
        loadedZaps = Array.isArray(data.zap) ? data.zap : [data.zap];
      } else if (Array.isArray(data)) {
        loadedZaps = data;
      }
      setZaps(loadedZaps.filter(Boolean));
    } catch (err: any) {
      console.error("Failed to fetch zaps:", err);
      const msg =
        err.response?.data?.message ||
        "Failed to load workflows. Please try again.";
      setError(msg);
      showError("Load failed", msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authLoading) return;

    const activeToken =
      token ||
      (typeof window !== "undefined" ? localStorage.getItem("token") : null);

    if (!activeToken) {
      router.push("/login?redirect=/dashboard");
      return;
    }

    fetchZaps();
  }, [authLoading, token, router, fetchZaps]);

  const filteredZaps = useMemo(() => {
    if (!searchQuery.trim()) return zaps;
    const q = searchQuery.toLowerCase().trim();

    return zaps.filter((z) => {
      const matchId = z.id.toLowerCase().includes(q);
      const matchTrigger = z.trigger?.type?.name.toLowerCase().includes(q);
      const matchAction = z.actions?.some((a) =>
        a.type?.name.toLowerCase().includes(q)
      );
      return matchId || matchTrigger || matchAction;
    });
  }, [zaps, searchQuery]);

  const handleCopyWebhook = (zapId: string) => {
    const webhookUrl = `${HOOKS_URL}/hooks/catch/${user?.id || "1"}/${zapId}`;
    navigator.clipboard.writeText(webhookUrl);
    setCopiedId(zapId);
    showCopied("Webhook URL copied to clipboard");
    setTimeout(() => {
      setCopiedId((prev) => (prev === zapId ? null : prev));
    }, 1800);
  };

  const avgActions =
    zaps.length === 0
      ? "0.0"
      : (
          zaps.reduce((acc, z) => acc + (z.actions?.length || 0), 0) /
          zaps.length
        ).toFixed(1);

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#111318] pb-20">
      <Appbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#E4E1D8]">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111318] tracking-tight">
              My Workflows
            </h1>
            <p className="text-sm text-[#5C6270] mt-1">
              Manage your automated workflows, active triggers, and connected
              steps.
            </p>
          </div>

          <PrimaryButton
            size="small"
            onClick={() => router.push("/zap/create")}
          >
            <Plus className="w-4 h-4" />
            <span>Create Zap</span>
          </PrimaryButton>
        </div>

        {/* Architectural Telemetry Strip */}
        <div className="my-6 rounded-2xl border border-[#E4E1D8] bg-white shadow-[0_1px_4px_rgba(17,19,24,0.03)]">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E4E1D8]">
            <div className="px-5 py-4 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6270]">
                  Active Workflows
                </span>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#111318] tabular-nums">
                  {loading ? "—" : zaps.length}
                </p>
              </div>
              <span className="h-2 w-2 rounded-full bg-[#E8481C]" />
            </div>

            <div className="px-5 py-4 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6270]">
                  Live Triggers
                </span>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#111318] tabular-nums">
                  {loading ? "—" : zaps.length}
                </p>
              </div>
              <span className="h-2 w-2 rounded-full bg-[#0E9F6E]" />
            </div>

            <div className="px-5 py-4 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6270]">
                  Avg. Steps / Workflow
                </span>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#111318] tabular-nums">
                  {loading ? "—" : avgActions}
                </p>
              </div>
              <span className="font-mono text-[11px] font-medium text-[#5C6270] bg-[#F1EFEA] px-2 py-0.5 rounded">
                steps
              </span>
            </div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-5">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C6270]" />
            <input
              type="text"
              placeholder="Search by trigger, action, or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-[#E4E1D8] bg-white text-[#111318] placeholder:text-[#5C6270]/70 focus:outline-none focus:ring-2 focus:ring-[#E8481C]/20 focus:border-[#E8481C] transition-colors"
            />
          </div>

          <p className="text-xs font-medium text-[#5C6270] tabular-nums">
            Showing {filteredZaps.length} of {zaps.length} automations
          </p>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="space-y-3.5">
            <ZapCardSkeleton />
            <ZapCardSkeleton />
            <ZapCardSkeleton />
          </div>
        ) : error ? (
          <ErrorState
            title="Failed to load your workflows"
            message={error}
            onRetry={fetchZaps}
          />
        ) : zaps.length === 0 ? (
          <EmptyState
            title="No workflows created yet"
            description="Automate repetitive tasks in seconds. Create your first Zap to connect your favorite triggers and actions."
            actionLabel="Create your first Zap"
            onAction={() => router.push("/zap/create")}
          />
        ) : filteredZaps.length === 0 ? (
          <div className="rounded-2xl border border-[#E4E1D8] bg-white p-12 text-center">
            <p className="text-base font-bold text-[#111318]">
              No matching workflows found
            </p>
            <p className="text-sm text-[#5C6270] mt-1">
              Try adjusting your search keyword &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-4 text-sm font-semibold text-[#E8481C] hover:text-[#D03B12]"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredZaps.map((z, idx) => {
              const webhookUrl = `${HOOKS_URL}/hooks/catch/${user?.id || "1"}/${z.id}`;
              const isCopied = copiedId === z.id;
              return (
                <motion.div
                  key={z.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.2,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.035, 0.25),
                    ease: EASE_OUT,
                  }}
                  className="th-card-hover rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-[0_1px_3px_rgba(17,19,24,0.03)] hover:border-[#CCC7BA] hover:shadow-[0_6px_18px_rgba(17,19,24,0.06)]"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Visual Flow Indicator */}
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="flex items-center gap-2.5">
                        <div
                          title={`Trigger: ${z.trigger?.type?.name || "Webhook"}`}
                          className="relative h-10 w-10 rounded-xl border border-[#E4E1D8] bg-[#F8F7F4] p-1.5 flex items-center justify-center"
                        >
                          {z.trigger?.type?.image ? (
                            <Image
                              src={z.trigger.type.image}
                              alt={z.trigger.type.name}
                              width={28}
                              height={28}
                              unoptimized
                              className="object-contain rounded"
                            />
                          ) : (
                            <Zap className="w-4 h-4 text-[#E8481C]" />
                          )}
                        </div>
                        <span className="text-xs font-bold text-[#111318]">
                          {z.trigger?.type?.name || "Trigger"}
                        </span>
                      </div>

                      <ArrowRight className="w-4 h-4 text-[#CCC7BA] shrink-0" />

                      {/* Actions Sequence */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {z.actions.map((act, index) => (
                          <div key={act.id} className="flex items-center gap-2">
                            <div
                              title={`Action ${index + 1}: ${act.type?.name || "Action"}`}
                              className="relative h-10 w-10 rounded-xl border border-[#E4E1D8] bg-white p-1.5 flex items-center justify-center"
                            >
                              {act.type?.image ? (
                                <Image
                                  src={act.type.image}
                                  alt={act.type.name}
                                  width={28}
                                  height={28}
                                  unoptimized
                                  className="object-contain rounded"
                                />
                              ) : (
                                <span className="font-mono text-xs font-bold text-[#5C6270] tabular-nums">
                                  #{index + 1}
                                </span>
                              )}
                            </div>
                            {index < z.actions.length - 1 && (
                              <ArrowRight className="w-3.5 h-3.5 text-[#CCC7BA]" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Inspect Button */}
                    <div className="flex items-center gap-2 self-end md:self-auto">
                      <button
                        type="button"
                        onClick={() => router.push(`/zap/${z.id}`)}
                        className="th-pressable inline-flex items-center gap-1.5 rounded-xl bg-[#111318] text-white px-4 py-2 text-xs font-semibold hover:bg-[#232730] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8481C]"
                      >
                        <span>Inspect Flow</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Metadata and Webhook Row */}
                  <div className="mt-4 pt-3 border-t border-[#E4E1D8]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-[#5C6270]">
                    <div className="flex items-center gap-4 flex-wrap">
                      <span>
                        <strong className="text-[#111318] font-semibold">
                          ID:
                        </strong>{" "}
                        <code className="bg-[#F1EFEA] px-1.5 py-0.5 rounded text-[11px] text-[#111318] font-mono">
                          {z.id}
                        </code>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#0E9F6E]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Active
                      </span>
                    </div>

                    {/* Webhook copy control */}
                    <div className="flex items-center gap-2 bg-[#F8F7F4] border border-[#E4E1D8] rounded-lg px-2.5 py-1">
                      <span className="font-mono text-[11px] text-[#5C6270] truncate max-w-[240px] sm:max-w-xs">
                        {webhookUrl}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyWebhook(z.id)}
                        className="p-1 text-[#5C6270] hover:text-[#E8481C] rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8481C]"
                        title="Copy Webhook URL"
                        aria-label="Copy Webhook URL"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-[#0E9F6E]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
