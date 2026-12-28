"use client";

import React, { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { Plus } from "lucide-react";

export interface AddNodeData {
  onAdd: () => void;
  [key: string]: unknown;
}

export const AddNode = memo(({ data }: NodeProps) => {
  const nodeData = data as unknown as AddNodeData;
  const { onAdd } = nodeData;

  return (
    <div className="flex flex-col items-center">
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-[#B8B3A6] !w-2.5 !h-2.5 !border-2 !border-white"
      />
      <button
        type="button"
        onClick={onAdd}
        className="th-pressable group flex items-center gap-2 rounded-full border border-dashed border-[#CCC7BA] bg-white px-5 py-2.5 text-xs font-semibold text-[#5C6270] shadow-[0_1px_4px_rgba(17,19,24,0.05)] hover:border-[#E8481C] hover:text-[#111318] hover:shadow-[0_4px_12px_rgba(232,72,28,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8481C]"
      >
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F1EFEA] text-[#111318] transition-colors duration-150 group-hover:bg-[#E8481C] group-hover:text-white">
          <Plus className="h-3.5 w-3.5" />
        </div>
        <span>Add Next Step</span>
      </button>
    </div>
  );
});

AddNode.displayName = "AddNode";
