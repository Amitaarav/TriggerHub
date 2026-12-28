"use client";

import React from "react";

export const Skeleton = ({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={`animate-pulse rounded-md bg-[#E4E1D8]/70 ${className}`}
      {...props}
    />
  );
};

export const ZapCardSkeleton = () => {
  return (
    <div className="rounded-2xl border border-[#E4E1D8] bg-white p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
        <Skeleton className="h-8 w-24 rounded-xl" />
      </div>
      <div className="pt-3 border-t border-[#E4E1D8]/70 flex justify-between items-center">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-6 w-48 rounded-lg" />
      </div>
    </div>
  );
};
