"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles, Star } from "lucide-react";

import { useAuth } from "@/components/auth-provider";
import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/toast-provider";
import { defaultStudentProfile } from "@/lib/data";
import { getStorageItem, storageKeys } from "@/lib/storage";

export default function LoginPage() {
  const router = useRouter();
  const { login, loginAsGuestStudent } = useAuth();
  const { showToast } = useToast();
  const [name, setName] = useState(defaultStudentProfile.name);
  const [studentId, setStudentId] = useState(defaultStudentProfile.studentId);
  const [role, setRole] = useState<"student" | "manager" | "">("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const draft = getStorageItem(storageKeys.loginDraft, {
      name: defaultStudentProfile.name,
      studentId: defaultStudentProfile.studentId
    });
    setName(draft.name);
    setStudentId(draft.studentId);
  }, []);

  const welcomeTags = useMemo(() => ["开学季", "社团招新", "智能匹配", "一站式报名"], []);

  const handleLogin = () => {
    if (!name.trim()) {
      setError("请先填写姓名，我们会用它生成你的校园身份。");
      return;
    }
    if (!studentId.trim()) {
      setError("请填写学号，便于保留你的体验状态。");
      return;
    }
    if (!role) {
      setError("请选择你的身份，再进入对应体验。");
      return;
    }

    setError("");
    setIsLoading(true);

    window.setTimeout(() => {
      const user = login({ name: name.trim(), studentId: studentId.trim(), role });
      setIsLoading(false);
      showToast(
        "登录成功",
        role === "student" ? "欢迎进入社团探索之旅。" : "欢迎进入社团管理工作台。"
      );
      router.push(user.role === "student" ? "/" : "/manager");
    }, 800);
  };

  const handleSkip = () => {
    loginAsGuestStudent();
    showToast("已进入学生体验", "暂时不登录也没关系，你可以先完整浏览学生主链路。");
    router.push("/");
  };

  return (
    <div className="pb-16">
      <PageHero
        badge="欢迎来到社团星图"
        title="从盲选到匹配，一站式完成社团招新"
        description="欢迎进入社团探索之旅。选择你的身份，进入对应体验；如果只是想先看看，也可以直接跳过登录体验学生端。"
      />

      <section className="container-shell">
        <div className="grid gap-6 lg:grid-cols-[1.08fr,0.92fr]">
          <Card className="relative overflow-hidden rounded-[36px] border-white/80 bg-[linear-gradient(135deg,rgba(239,250,243,0.96),rgba(245,248,255,0.96))] p-6 md:p-8">
            <div className="absolute -right-12 top-6 h-44 w-44 rounded-full bg-[#ffe1b6]/80 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-44 w-44 rounded-full bg-[#d6f1e6]/80 blur-3xl" />
            <div className="relative z-10">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-primary shadow-soft">
                <Sparkles className="h-5 w-5" />
              </div>
              <h2 className="font-display text-3xl font-semibold md:text-4xl">开学第一站，从这里开始</h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">
                看社团、做测评、收推荐、统一报名、追踪进度，都在同一个入口完成。学生可以快速找到更适合自己的社团，社团管理者也能更轻松地处理招新流程。
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {welcomeTags.map((tag) => (
                  <Badge key={tag} className="bg-white/90 text-foreground">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[30px] bg-white/88 p-5">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 text-primary" />
                    学生
                  </div>
                  <div className="mt-2 text-lg font-semibold">先测评，再找到更适合的社团</div>
                  <div className="mt-2 text-sm leading-6 text-muted-foreground">
                    从问卷、推荐、详情、报名到进度追踪，整个流程都能直接演示。
                  </div>
                </div>
                <div className="rounded-[30px] bg-white/88 p-5">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 text-primary" />
                    社团管理者
                  </div>
                  <div className="mt-2 text-lg font-semibold">轻量管理招新流程</div>
                  <div className="mt-2 text-sm leading-6 text-muted-foreground">
                    查看报名学生、筛选状态、发送面试通知、更新录取结果都能在前端完整演示。
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="rounded-[36px] border-white/80 bg-white/90 p-6 md:p-8 shadow-soft">
            <div>
              <div className="text-sm text-muted-foreground">登录社团星图</div>
              <h2 className="mt-2 text-2xl font-semibold">选择你的身份，进入对应体验</h2>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-2 text-sm text-muted-foreground">姓名</div>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <div className="mb-2 text-sm text-muted-foreground">学号</div>
                <Input value={studentId} onChange={(e) => setStudentId(e.target.value)} />
              </div>
              <div>
                <div className="mb-2 text-sm text-muted-foreground">用户身份</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["student", "学生", "进入测评、推荐、报名与进度体验"],
                    ["manager", "社团管理者", "进入工作台查看招新情况"]
                  ].map(([value, label, desc]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRole(value as "student" | "manager")}
                      className={`rounded-[28px] border px-4 py-4 text-left transition ${
                        role === value ? "border-primary bg-primary/10" : "border-border bg-white hover:border-primary/40"
                      }`}
                    >
                      <div className="font-medium">{label}</div>
                      <div className="mt-1 text-sm text-muted-foreground">{desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {error && <div className="rounded-2xl bg-[#fff1ef] px-4 py-3 text-sm text-[#b5473d]">{error}</div>}

              <div className="flex flex-col gap-3">
                <Button onClick={handleLogin} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      登录中...
                    </>
                  ) : (
                    "登录并进入"
                  )}
                </Button>
                <Button variant="ghost" onClick={handleSkip}>
                  跳过登录，直接以学生身份体验
                </Button>
              </div>

              <div className="rounded-3xl bg-muted/60 p-4 text-sm leading-6 text-muted-foreground">
                切换身份时会自动保留你的姓名和学号，下次只需要重新选择身份即可，更适合面试现场快速演示。
              </div>

              <div className="text-sm text-muted-foreground">
                想先看看首页？
                <Link href="/" className="ml-1 text-primary">
                  返回首页
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
