"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BellRing, CheckCheck, Eye, Filter, LogOut, Repeat2, Send, Users } from "lucide-react";

import { useAuth } from "@/components/auth-provider";
import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/toast-provider";
import { clubs, managerApplicants, managerClubs } from "@/lib/data";
import { getStorageItem, setStorageItem, storageKeys } from "@/lib/storage";
import { ManagerApplicant } from "@/lib/types";

const statusFilters = ["全部", "待审核", "待面试", "已录取", "未录取"] as const;

export default function ManagerPage() {
  const router = useRouter();
  const { user, hydrated, logout, switchIdentity } = useAuth();
  const { showToast } = useToast();
  const [activeClubId, setActiveClubId] = useState(managerClubs[0].clubId);
  const [activeStatus, setActiveStatus] = useState<(typeof statusFilters)[number]>("全部");
  const [applicants, setApplicants] = useState<ManagerApplicant[]>(managerApplicants);
  const [selectedApplicantId, setSelectedApplicantId] = useState(managerApplicants[0]?.id ?? "");

  useEffect(() => {
    setApplicants(getStorageItem(storageKeys.managerApplicants, managerApplicants));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (!user || user.role !== "manager") {
      router.push("/login");
    }
  }, [hydrated, router, user]);

  const currentClub = clubs.find((club) => club.id === activeClubId);
  const currentManagerTitle = managerClubs.find((item) => item.clubId === activeClubId)?.managerTitle ?? "社团管理者";

  const currentApplicants = applicants.filter(
    (item) => item.clubId === activeClubId && (activeStatus === "全部" || item.status === activeStatus)
  );

  const selectedApplicant = applicants.find((item) => item.id === selectedApplicantId) ?? currentApplicants[0];

  const summary = useMemo(() => {
    const scoped = applicants.filter((item) => item.clubId === activeClubId);
    return {
      total: scoped.length,
      pending: scoped.filter((item) => item.status === "待审核").length,
      interview: scoped.filter((item) => item.status === "待面试").length,
      admitted: scoped.filter((item) => item.status === "已录取").length
    };
  }, [activeClubId, applicants]);

  const updateApplicantStatus = (id: string, status: ManagerApplicant["status"]) => {
    const next = applicants.map((item) => (item.id === id ? { ...item, status } : item));
    setApplicants(next);
    setStorageItem(storageKeys.managerApplicants, next);
    showToast(
      "状态已更新",
      status === "待面试" ? "已加入面试通知名单。" : "这位同学的当前处理状态已经更新。"
    );
  };

  const handleLogout = () => {
    logout();
    showToast("已退出登录", "你可以回到首页继续浏览，或重新选择身份。");
    router.push("/");
  };

  const handleSwitchIdentity = () => {
    switchIdentity();
    showToast("请重新选择身份", "姓名和学号已保留，切换身份会更顺手。");
    router.push("/login");
  };

  if (!hydrated || !user || user.role !== "manager") {
    return null;
  }

  return (
    <div className="pb-16">
      <PageHero
        badge="社团管理后台"
        title={`你好，${user.name}｜${currentManagerTitle}`}
        description="今天你可以在这里查看报名变化、处理待办事项，并把招新流程推进得更清楚、更顺手。"
      />

      <section className="container-shell space-y-6">
        <Card className="rounded-[34px] border-white/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.95),rgba(239,250,243,0.92))] p-5 md:p-6 shadow-soft">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-sm text-muted-foreground">今日工作台</div>
              <div className="mt-1 text-2xl font-semibold">{currentClub?.name}</div>
              <div className="mt-2 text-sm text-muted-foreground">
                今天 {currentClub?.name} 新增 {summary.pending + summary.interview} 位待处理报名，其中 {summary.pending} 位待审核，{summary.interview} 位待发送面试通知。
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="rounded-full bg-white px-4 py-2 text-sm shadow-sm">
                {user.name} · 社团管理者
              </div>
              <Button variant="outline" className="bg-white" onClick={handleSwitchIdentity}>
                <Repeat2 className="mr-2 h-4 w-4" />
                切换身份
              </Button>
              <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                退出登录
              </Button>
            </div>
          </div>
        </Card>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "报名总人数", value: String(summary.total), icon: <Users className="h-5 w-5 text-primary" /> },
            { label: "待处理", value: String(summary.pending), icon: <Filter className="h-5 w-5 text-primary" /> },
            { label: "待通知面试", value: String(summary.interview), icon: <BellRing className="h-5 w-5 text-primary" /> },
            { label: "已录取", value: String(summary.admitted), icon: <CheckCheck className="h-5 w-5 text-primary" /> }
          ].map((item) => (
            <Card key={item.label} className="rounded-[32px] border-white/80 bg-white/92 p-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">{item.label}</div>
                {item.icon}
              </div>
              <div className="mt-3 text-3xl font-semibold text-primary">{item.value}</div>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[320px,1fr]">
          <div className="space-y-5">
            <Card className="rounded-[32px] border-white/80 bg-white/92 p-5">
              <div className="text-lg font-semibold">我负责的社团</div>
              <div className="mt-4 space-y-3">
                {managerClubs.map((item) => {
                  const club = clubs.find((clubItem) => clubItem.id === item.clubId);
                  if (!club) return null;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveClubId(item.clubId)}
                      className={`w-full rounded-3xl px-4 py-4 text-left transition ${
                        activeClubId === item.clubId ? "bg-primary text-white" : "bg-muted/70"
                      }`}
                    >
                      <div className="font-medium">{club.name}</div>
                      <div className={`mt-1 text-sm ${activeClubId === item.clubId ? "text-white/80" : "text-muted-foreground"}`}>
                        {item.managerTitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card className="rounded-[32px] border-white/80 bg-white/92 p-5">
              <div className="text-lg font-semibold">快捷操作</div>
              <div className="mt-4 grid gap-3">
                <Button variant="secondary" onClick={() => selectedApplicant && updateApplicantStatus(selectedApplicant.id, "待面试")}>
                  <Send className="mr-2 h-4 w-4" />
                  发送面试通知
                </Button>
                <Button variant="outline" className="bg-white" onClick={() => selectedApplicant && updateApplicantStatus(selectedApplicant.id, "已录取")}>
                  标记为已录取
                </Button>
                <Link href={`/clubs/${currentClub?.slug ?? "photo-lab"}`}>
                  <Button variant="ghost" className="w-full">
                    查看社团信息
                  </Button>
                </Link>
              </div>
            </Card>
          </div>

          <div className="space-y-5">
            <Card className="rounded-[32px] border-white/80 bg-white/92 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">报名学生</div>
                  <div className="text-2xl font-semibold">{currentClub?.name}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {statusFilters.map((status) => (
                    <Button
                      key={status}
                      size="sm"
                      variant={activeStatus === status ? "default" : "outline"}
                      className={activeStatus !== status ? "bg-white" : ""}
                      onClick={() => setActiveStatus(status)}
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {currentApplicants.map((applicant) => (
                  <button
                    key={applicant.id}
                    type="button"
                    onClick={() => setSelectedApplicantId(applicant.id)}
                    className={`flex w-full flex-col gap-3 rounded-3xl px-4 py-4 text-left transition md:flex-row md:items-center md:justify-between ${
                      selectedApplicantId === applicant.id ? "bg-primary/10 ring-1 ring-primary/30" : "bg-muted/70"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{applicant.name}</span>
                        <Badge>{applicant.status}</Badge>
                      </div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        {applicant.studentId} · {applicant.major} · {applicant.submittedAt}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {applicant.interests.map((item) => (
                          <Badge key={item} className="bg-white text-foreground">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground md:max-w-xs">{applicant.profileSummary}</div>
                  </button>
                ))}
              </div>
            </Card>

            {selectedApplicant && (
              <Card className="rounded-[32px] border-white/80 bg-white/92 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">学生详情</div>
                    <div className="mt-1 text-2xl font-semibold">{selectedApplicant.name}</div>
                  </div>
                  <Eye className="h-5 w-5 text-primary" />
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl bg-muted/70 p-4 text-sm leading-7 text-muted-foreground">
                    <div className="font-medium text-foreground">基础信息</div>
                    <div className="mt-2">学号：{selectedApplicant.studentId}</div>
                    <div>专业：{selectedApplicant.major}</div>
                    <div>报名时间：{selectedApplicant.submittedAt}</div>
                  </div>
                  <div className="rounded-3xl bg-muted/70 p-4 text-sm leading-7 text-muted-foreground">
                    <div className="font-medium text-foreground">推荐摘要</div>
                    <div className="mt-2">{selectedApplicant.profileSummary}</div>
                    <div className="mt-2">备注：{selectedApplicant.note}</div>
                  </div>
                </div>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Button variant="secondary" onClick={() => updateApplicantStatus(selectedApplicant.id, "待面试")}>
                    发送面试通知
                  </Button>
                  <Button variant="outline" className="bg-white" onClick={() => updateApplicantStatus(selectedApplicant.id, "已录取")}>
                    更新为已录取
                  </Button>
                  <Button variant="ghost" onClick={() => updateApplicantStatus(selectedApplicant.id, "未录取")}>
                    更新为未录取
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
