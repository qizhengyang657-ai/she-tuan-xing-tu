"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, LayoutDashboard, MessageCircleQuestion, Sparkles, Users } from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "首页", icon: Compass },
  { href: "/questionnaire", label: "测评", icon: Sparkles },
  { href: "/clubs", label: "社团库", icon: Users },
  { href: "/progress", label: "进度", icon: LayoutDashboard },
  { href: "/community", label: "问答", icon: MessageCircleQuestion }
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="relative min-h-screen pb-24">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-background/85 backdrop-blur-xl">
        <div className="container-shell flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-lg font-semibold text-white shadow-soft">
              星
            </div>
            <div>
              <div className="font-display text-lg font-semibold">社团星图</div>
              <div className="text-xs text-muted-foreground">新生社团招新智能匹配平台</div>
            </div>
          </Link>
          <div className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition",
                    active ? "bg-primary text-white" : "text-muted-foreground hover:bg-white hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </header>
      <main>{children}</main>
      <nav className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-24px)] max-w-md -translate-x-1/2 rounded-full border border-white/70 bg-white/90 px-3 py-2 shadow-soft backdrop-blur md:hidden">
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-full py-2 text-[11px]",
                  active ? "bg-primary text-white" : "text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
