"use client";

import { FooterSection } from "@/types/footerSection";
import { Zap } from "lucide-react";

export const Footer = ({ data }: { data: FooterSection[] }) => {
  return (
    <footer className="border-t border-[#E4E1D8] bg-[#111318] text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {data.map((section) => (
            <div key={section.title}>
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white/90 pb-3 mb-3 border-b border-white/10">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      className="text-sm text-[#9CA3AF] hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:text-white focus-visible:underline underline-offset-4"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10">
              <Zap className="h-3.5 w-3.5 fill-[#E8481C] text-[#E8481C]" />
            </div>
            <span className="font-display text-sm font-bold tracking-tight text-white">
              TriggerHub
            </span>
          </div>

          <p className="text-xs text-[#9CA3AF]">
            &copy; {new Date().getFullYear()} TriggerHub Inc. Developed by Amit Kumar Gupta.
          </p>
        </div>
      </div>
    </footer>
  );
};
