"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Zap,
  LayoutDashboard,
  PlusCircle,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { showSuccess } from "@/lib/toast";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const Appbar = () => {
  const { user, token, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const isLoggedIn = !!token;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    showSuccess("Signed out", "You have been safely signed out.");
    router.push("/");
  };

  const getInitials = () => {
    if (user?.name) {
      const parts = user.name.trim().split(" ");
      if (parts.length >= 2) {
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
      }
      return user.name.slice(0, 2).toUpperCase();
    }
    if (user?.email) {
      return user.email.slice(0, 2).toUpperCase();
    }
    return "U";
  };

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Create Zap", href: "/zap/create", icon: PlusCircle },
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#E4E1D8] bg-[#F8F7F4]/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => router.push("/")}
            className="flex items-center gap-2.5 cursor-pointer group select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8481C] rounded-lg px-1 py-0.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111318] text-white shadow-xs transition-transform duration-150 group-hover:scale-105">
              <Zap className="h-4 w-4 fill-[#E8481C] text-[#E8481C]" />
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight text-[#111318]">
              TriggerHub
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {isLoggedIn ? (
              <>
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => router.push(item.href)}
                      className={`relative inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8481C] ${
                        isActive
                          ? "text-[#111318]"
                          : "text-[#5C6270] hover:text-[#111318]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="appbar-active-pill"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0.1 }
                              : { type: "spring", duration: 0.35, bounce: 0.15 }
                          }
                          className="absolute inset-0 rounded-lg bg-white border border-[#E4E1D8] shadow-[0_1px_2px_rgba(17,19,24,0.05)] -z-10"
                        />
                      )}
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}

                {/* Profile Avatar & Dropdown */}
                <div className="relative ml-2" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    className="th-pressable flex items-center gap-2 rounded-full p-1 pr-2.5 text-sm bg-white border border-[#E4E1D8] hover:border-[#CCC7BA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8481C]"
                  >
                    <span className="sr-only">Open user menu</span>
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111318] text-white font-bold text-[11px] tracking-wide">
                      {getInitials()}
                    </div>
                    <span className="text-[#111318] font-medium text-sm hidden lg:inline max-w-[120px] truncate">
                      {user?.name ||
                        (user?.email ? user.email.split("@")[0] : "Account")}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[#5C6270] transition-transform duration-150 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="menu"
                        aria-orientation="vertical"
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.96, y: -4 }
                        }
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.96, y: -4 }
                        }
                        transition={{ duration: 0.16, ease: EASE_OUT }}
                        style={{ transformOrigin: "top right" }}
                        className="absolute right-0 mt-2 w-64 rounded-xl bg-white p-1.5 shadow-[0_12px_32px_rgba(17,19,24,0.1)] border border-[#E4E1D8] focus:outline-none z-50"
                      >
                        <div className="border-b border-[#E4E1D8] px-3 py-2.5">
                          <p className="text-[11px] font-semibold text-[#5C6270] uppercase tracking-wider">
                            Signed in as
                          </p>
                          <p className="text-sm font-bold text-[#111318] truncate mt-0.5">
                            {user?.name || "User"}
                          </p>
                          <p className="text-xs text-[#5C6270] truncate font-mono">
                            {user?.email || ""}
                          </p>
                        </div>

                        <div className="py-1">
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setDropdownOpen(false);
                              router.push("/dashboard");
                            }}
                            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#111318] hover:bg-[#F1EFEA] transition-colors"
                          >
                            <LayoutDashboard className="h-4 w-4 text-[#5C6270]" />
                            <span>My Workflows</span>
                          </button>

                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setDropdownOpen(false);
                              router.push("/zap/create");
                            }}
                            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#111318] hover:bg-[#F1EFEA] transition-colors"
                          >
                            <PlusCircle className="h-4 w-4 text-[#5C6270]" />
                            <span>New Automation</span>
                          </button>
                        </div>

                        <div className="border-t border-[#E4E1D8] pt-1">
                          <button
                            type="button"
                            role="menuitem"
                            onClick={handleLogout}
                            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <LogOut className="h-4 w-4 text-red-500" />
                            <span>Sign out</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => router.push("/login")}
                  className="px-4 py-2 text-sm font-semibold text-[#5C6270] hover:text-[#111318] hover:bg-[#F1EFEA] rounded-lg transition-colors"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/signup")}
                  className="th-pressable px-4 py-2 text-sm font-semibold bg-[#111318] text-white hover:bg-[#232730] rounded-lg shadow-xs"
                >
                  Sign up free
                </button>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-lg p-2 text-[#111318] hover:bg-[#F1EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8481C]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="md:hidden border-t border-[#E4E1D8] bg-[#F8F7F4] px-4 pt-3 pb-5 space-y-2 shadow-lg"
          >
            {isLoggedIn ? (
              <>
                <div className="px-3 py-2 border-b border-[#E4E1D8]">
                  <p className="font-bold text-sm text-[#111318]">
                    {user?.name || "User"}
                  </p>
                  <p className="text-xs text-[#5C6270] font-mono">
                    {user?.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    router.push("/dashboard");
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#111318] hover:bg-[#F1EFEA]"
                >
                  <LayoutDashboard className="h-4 w-4 text-[#5C6270]" />
                  <span>Dashboard</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    router.push("/zap/create");
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#111318] hover:bg-[#F1EFEA]"
                >
                  <PlusCircle className="h-4 w-4 text-[#5C6270]" />
                  <span>Create Zap</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign out</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    router.push("/login");
                  }}
                  className="w-full text-center py-2.5 text-sm font-semibold text-[#111318] bg-white border border-[#E4E1D8] rounded-lg"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    router.push("/signup");
                  }}
                  className="w-full text-center py-2.5 text-sm font-semibold text-white bg-[#E8481C] rounded-lg"
                >
                  Sign up free
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
