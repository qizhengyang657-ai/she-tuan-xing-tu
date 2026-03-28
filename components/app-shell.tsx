"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Compass, LayoutDashboard, LogOut, MessageCircleQuestion, Repeat2, Sparkles, Users } from "lucide-react";

import { getRoleLabel, useAuth } from "@/components/auth-provider";
import { useToast } from "@/components/toast-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const studentNavItems = [
  { href: "/", label: "首页", icon: Compass },
  { href: "/questionnaire", label: "测评", icon: Sparkles },
  { href: "/clubs", label: "社团库", icon: Users },
  { href: "/progress", label: "进度", icon: LayoutDashboard },
  { href: "/community", label: "问答", icon: MessageCircleQuestion }
];

const managerNavItems = [
  { href: "/manager", label: "工作台", icon: LayoutDashboard },
  { href: "/clubs", label: "社团信息", icon: Users },
  { href: "/community", label: "问答", icon: MessageCircleQuestion }
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, hydrated, logout, switchIdentity } = useAuth();
  const { showToast } = useToast();
  const navItems = user?.role === "manager" ? managerNavItems : studentNavItems;
  const showUserArea = hydrated && (pathname === "/" || pathname.startsWith("/manager"));

  const handleLogout = () => {
    logout();
    showToast("已退出登录", "你现在可以重新选择身份，或直接继续浏览学生体验。");
    router.push("/");
  };

  const handleSwitchIdentity = () => {
    switchIdentity();
    showToast("请重新选择身份", "姓名和学号已为你保留，重新选择身份就能继续体验。");
    router.push("/login");
  };

  return (
    <div className="relative min-h-screen pb-24">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-background/85 backdrop-blur-xl">
        <div className="container-shell flex items-center justify-between py-4">
          <Link href={user?.role === "manager" ? "/manager" : "/"} className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-lg font-semibold text-white shadow-soft">
              星
            </div>
            <div>
              <div className="font-display text-lg font-semibold">社团星图</div>
              <div className="text-xs text-muted-foreground">从盲选到匹配，一站式完成社团招新</div>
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

            {showUserArea &&
              (user ? (
                <div className="ml-3 flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-2 shadow-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                    {user.name.slice(0, 1)}
                  </div>
                  <div className="text-sm">
                    <div className="font-medium">{user.name}</div>
                    <div className="text-xs text-muted-foreground">{getRoleLabel(user)}</div>
                  </div>
                  {user.role === "manager" && (
                    <Link href="/manager">
                      <Button size="sm" variant="secondary">
                        进入管理后台
                      </Button>
                    </Link>
                  )}
                  <Button size="sm" variant="ghost" onClick={handleSwitchIdentity}>
                    <Repeat2 className="mr-1 h-4 w-4" />
                    切换身份
                  </Button>
                  <Button size="sm" variant="ghost" onClick={handleLogout}>
                    <LogOut className="mr-1 h-4 w-4" />
                    退出登录
                  </Button>
                </div>
              ) : (
                <Link href="/login">
                  <Button variant="outline" className="bg-white/85">
                    登录
                  </Button>
                </Link>
              ))}
          </div>

          {showUserArea && (
            <div className="flex items-center gap-2 md:hidden">
              {user ? (
                <>
                  {user.role === "manager" && (
                    <Link href="/manager">
                      <Button variant="outline" size="sm" className="bg-white/85">
                        后台
                      </Button>
                    </Link>
                  )}
                  <Button variant="outline" size="sm" className="bg-white/85" onClick={handleSwitchIdentity}>
                    切换
                  </Button>
                  <Button variant="outline" size="sm" className="bg-white/85" onClick={handleLogout}>
                    退出
                  </Button>
                </>
              ) : (
                <Link href="/login">
                  <Button variant="outline" size="sm" className="bg-white/85">
                    登录
                  </Button>
                </Link>
              )}
            </div>
          )}
        </div>
      </header>
      <main>{children}</main>
      <nav className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-24px)] max-w-md -translate-x-1/2 rounded-full border border-white/70 bg-white/90 px-3 py-2 shadow-soft backdrop-blur md:hidden">
        <div className={cn("grid gap-1", navItems.length === 5 ? "grid-cols-5" : "grid-cols-3")}>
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
