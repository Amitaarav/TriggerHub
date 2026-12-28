"use client";

import { ReactNode } from "react";

interface LinkButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "default" | "outline" | "ghost";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export const LinkButton = ({
  children,
  onClick,
  className = "",
  variant = "default",
  disabled = false,
  type = "button",
}: LinkButtonProps) => {
  const baseClasses =
    "th-pressable inline-flex items-center justify-center font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8481C] focus-visible:ring-offset-1 rounded-xl text-sm px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses = {
    default: "bg-[#111318] text-white hover:bg-[#232730] shadow-xs",
    outline:
      "border border-[#E4E1D8] bg-white text-[#111318] hover:bg-[#F1EFEA] hover:border-[#CCC7BA]",
    ghost: "text-[#5C6270] hover:bg-[#F1EFEA] hover:text-[#111318]",
  }[variant];

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
};
