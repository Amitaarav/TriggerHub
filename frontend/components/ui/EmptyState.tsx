"use client";

import React, { ReactNode } from "react";
import { FolderPlus, LucideIcon } from "lucide-react";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: LucideIcon;
  children?: ReactNode;
}

export const EmptyState = ({
  title,
  description,
  actionLabel,
  onAction,
  icon: Icon = FolderPlus,
  children,
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CCC7BA] bg-white p-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EFEA] border border-[#E4E1D8] text-[#E8481C] mb-4">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="font-display text-lg font-bold text-[#111318]">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-[#5C6270]">{description}</p>
      {actionLabel && onAction && (
        <div className="mt-6">
          <PrimaryButton onClick={onAction}>{actionLabel}</PrimaryButton>
        </div>
      )}
      {children}
    </div>
  );
};
