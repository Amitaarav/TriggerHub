"use client";

import React, { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { Play, CheckCircle2, AlertCircle, Edit2, Trash2 } from "lucide-react";
import Image from "next/image";

export interface ActionNodeData {
  index: number;
  availableActionId?: string;
  name?: string;
  image?: string;
  metadata?: Record<string, unknown> | null;
  isConfigured: boolean;
  onConfigure: () => void;
  onDelete: () => void;
  [key: string]: unknown;
}

export const ActionNode = memo(({ data }: NodeProps) => {
  const nodeData = data as unknown as ActionNodeData;
  const { index, name, image, metadata, isConfigured, onConfigure, onDelete } =
    nodeData;

  const getMetadataSummary = () => {
    if (!metadata || Object.keys(metadata).length === 0) return null;
    if (metadata.email) {
      return `To: ${metadata.email}`;
    }
    if (metadata.address && metadata.amount) {
      return `${metadata.amount} SOL -> ${String(metadata.address).slice(0, 6)}...`;
    }
    return "Configured";
  };

  const metaSummary = getMetadataSummary();
  const paddedIndex = String(index).padStart(2, "0");

  return (
    <div
      onClick={onConfigure}
      className={`th-card-hover group relative min-w-[290px] max-w-[330px] rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(17,19,24,0.06)] hover:shadow-[0_10px_24px_rgba(17,19,24,0.1)] cursor-pointer border ${
        isConfigured
          ? "border-[#E4E1D8] hover:border-[#111318]"
          : "border-dashed border-amber-400 hover:border-amber-500 bg-amber-50/20"
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-[#111318] !w-3 !h-3 !border-2 !border-white"
      />

      {/* Node Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#E4E1D8]">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111318] text-white">
            <Play className="h-3 w-3 fill-white text-white" />
          </div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#111318] tabular-nums">
            {paddedIndex} · Action
          </span>
        </div>

        <div>
          {isConfigured ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E9F6E] bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" />
              Ready
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200/70 px-2 py-0.5 rounded-full">
              <AlertCircle className="w-3 h-3" />
              Incomplete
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
              alt={name || "Action"}
              width={28}
              height={28}
              unoptimized
              className="object-contain rounded"
            />
          </div>
        ) : (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1EFEA] border border-[#E4E1D8] text-[#5C6270]">
            <Play className="h-4 w-4" />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-[#111318] truncate">
            {name || "Select an Action"}
          </p>
          <p className="text-xs text-[#5C6270] truncate mt-0.5">
            {metaSummary ||
              (isConfigured ? "Action configured" : "Click to configure action")}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 opacity-75 group-hover:opacity-100 transition-opacity duration-150">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onConfigure();
            }}
            className="p-1.5 rounded-lg text-[#5C6270] hover:text-[#111318] hover:bg-[#F1EFEA]"
            aria-label="Edit action"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1.5 rounded-lg text-[#5C6270] hover:text-red-600 hover:bg-red-50"
            aria-label="Remove action"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-[#111318] !w-3 !h-3 !border-2 !border-white"
      />
    </div>
  );
});

ActionNode.displayName = "ActionNode";
