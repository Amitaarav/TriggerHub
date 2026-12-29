import type { Metadata } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "sonner";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, Loader2 } from "lucide-react";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "TriggerHub — Durable Event & Workflow Automation",
  description:
    "Connect webhooks, stream events, and automate multi-step business workflows reliably.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-[#F8F7F4] font-sans text-[#111318] antialiased">
        <AuthProvider>{children}</AuthProvider>
        <Toaster
          position="bottom-right"
          offset={20}
          mobileOffset={16}
          visibleToasts={3}
          closeButton
          expand={false}
          gap={10}
          icons={{
            success: <CheckCircle2 className="h-4 w-4 text-[#0E9F6E]" />,
            error: <AlertCircle className="h-4 w-4 text-red-600" />,
            warning: <AlertTriangle className="h-4 w-4 text-[#E8481C]" />,
            info: <Info className="h-4 w-4 text-[#111318]" />,
            loading: <Loader2 className="h-4 w-4 text-[#E8481C] animate-spin" />,
          }}
          toastOptions={{
            style: {
              background: "#FFFFFF",
              color: "#111318",
              border: "1px solid #E4E1D8",
              borderRadius: "0.75rem",
              boxShadow: "0 10px 28px rgba(17, 19, 24, 0.10)",
              fontFamily: "var(--font-sans)",
              zIndex: 9999,
            },
            classNames: {
              title: "!font-semibold !text-sm !text-[#111318]",
              description: "!text-xs !text-[#5C6270]",
              closeButton:
                "!bg-[#F8F7F4] !border-[#E4E1D8] !text-[#5C6270] hover:!text-[#111318] hover:!bg-[#F1EFEA]",
              actionButton:
                "!bg-[#111318] !text-white !font-semibold !rounded-lg",
              cancelButton:
                "!bg-[#F1EFEA] !text-[#111318] !font-medium !rounded-lg",
            },
          }}
        />
      </body>
    </html>
  );
}
