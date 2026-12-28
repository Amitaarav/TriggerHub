"use client";

import { ReactNode } from "react";
import { Loader2 } from "lucide-react";

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  size?: "big" | "small";
  disabled?: boolean;
  isLoading?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export const PrimaryButton = ({
  children,
  onClick,
  size = "small",
  disabled = false,
  isLoading = false,
  type = "button",
  className = "",
}: PrimaryButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`th-pressable inline-flex items-center justify-center font-semibold rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8481C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4] bg-[#E8481C] hover:bg-[#D03B12] active:bg-[#B9320E] text-white shadow-[0_1px_2px_rgba(17,19,24,0.12),0_4px_12px_rgba(232,72,28,0.18)] hover:shadow-[0_2px_4px_rgba(17,19,24,0.14),0_8px_18px_rgba(232,72,28,0.22)] disabled:opacity-55 disabled:cursor-not-allowed disabled:shadow-none ${
        size === "small" ? "text-sm px-5 py-2.5" : "text-base px-7 py-3.5"
      } ${className}`}
    >
      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      <span className="inline-flex items-center gap-2">{children}</span>
    </button>
  );
};
