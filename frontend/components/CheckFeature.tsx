import { CheckCircle2 } from "lucide-react";

export const CheckFeature = ({ label }: { label: string }) => {
  return (
    <div className="flex items-center gap-3 text-sm font-medium text-[#111318]">
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E9F6E]" />
      <span>{label}</span>
    </div>
  );
};
