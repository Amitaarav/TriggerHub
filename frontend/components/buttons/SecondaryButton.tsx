"use client";

import React, { ReactNode } from "react";

interface SecondaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  size?: "big" | "small";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export const SecondaryButton = ({
  children,
  onClick,
  size = "small",
  disabled = false,
  type = "button",
  className = "",
}: SecondaryButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`th-pressable inline-flex items-center justify-center font-semibold rounded-xl border border-[#E4E1D8] bg-white text-[#111318] hover:bg-[#F1EFEA] hover:border-[#CCC7BA] active:bg-[#E7E4DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4] shadow-[0_1px_2px_rgba(17,19,24,0.04)] disabled:opacity-50 disabled:cursor-not-allowed ${
        size === "small" ? "px-5 py-2.5 text-sm" : "px-7 py-3.5 text-base"
      } ${className}`}
    >
      {children}
    </button>
  );
};
