"use client";

import React, { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { Zap, CheckCircle2, AlertCircle, Edit2 } from "lucide-react";
import Image from "next/image";

export interface TriggerNodeData {
  id?: string;
  name?: string;
  image?: string;
  isConfigured: boolean;
  onConfigure: () => void;
  [key: string]: unknown;
}

export const TriggerNode = memo(({ data }: NodeProps) => {
  const nodeData = data as unknown as TriggerNodeData;
  const { name, image, isConfigured, onConfigure } = nodeData;

  return (
    <div
      onClick={onConfigure}
      className={`th-card-hover group relative min-w-[290px] max-w-[330px] rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(17,19,24,0.06)] hover:shadow-[0_10px_24px_rgba(17,19,24,0.1)] cursor-pointer border ${
        isConfigured
          ? "border-[#E4E1D8] hover:border-[#E8481C]"
          : "border-dashed border-[#E8481C]/70 hover:border-[#E8481C] bg-[#FFFDFB]"
      }`}
    >
      {/* Node Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#E4E1D8]">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#E8481C] text-white">
            <Zap className="h-3.5 w-3.5 fill-white text-white" />
          </div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#111318] tabular-nums">
            01 · Trigger
          </span>
        </div>

        <div>
          {isConfigured ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E9F6E] bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" />
              Ready
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E8481C] bg-orange-50 border border-orange-200/70 px-2 py-0.5 rounded-full">
              <AlertCircle className="w-3 h-3" />
              Required
            </span>
          )}
        </div>
      </div>

      {/* Node Body */}
      <div className="pt-3 flex items-center gap-3">
        {image ? (
          <div className="relative h-10 w-10 shrink-0 rounded-xl overflow-hidden border border-[#E4E1D8] bg-[#F8F7F4] p-1.5 flex items-center justify-center">
            <Image
              src={image}
              alt={name || "Trigger"}
              width={28}
              height={28}
              unoptimized
              className="object-contain rounded"
            />
          </div>
        ) : (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1EFEA] border border-[#E4E1D8] text-[#E8481C]">
            <Zap className="h-5 w-5" />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-[#111318] truncate">
            {name || "Select a Trigger"}
          </p>
          <p className="text-xs text-[#5C6270] truncate mt-0.5">
            {isConfigured
              ? "Starts workflow sequence"
              : "Click to choose trigger event"}
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onConfigure();
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 p-1.5 rounded-lg text-[#5C6270] hover:text-[#E8481C] hover:bg-[#F1EFEA] focus:opacity-100"
          aria-label="Edit trigger"
        >
          <Edit2 className="w-4 h-4" />
        </button>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-[#E8481C] !w-3 !h-3 !border-2 !border-white"
      />
    </div>
  );
});

TriggerNode.displayName = "TriggerNode";
