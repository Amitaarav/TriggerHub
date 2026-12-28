import { Check } from "lucide-react";

export const Feature = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) => {
  return (
    <div className="inline-flex items-center gap-2 text-sm">
      <Check className="h-4 w-4 shrink-0 text-[#0E9F6E]" />
      <span className="font-semibold text-[#111318]">{title}</span>
      <span className="text-[#5C6270]">{subtitle}</span>
    </div>
  );
};
