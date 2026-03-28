"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Paperclip, Send, ShieldCheck } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { clubs, defaultStudentProfile, initialApplications } from "@/lib/data";
import { getStorageItem, setStorageItem, storageKeys } from "@/lib/storage";
import { ApplicationRecord } from "@/lib/types";

function ApplyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const clubId = searchParams.get("clubId");
  const selectedClub = useMemo(() => clubs.find((club) => club.id === clubId) ?? clubs[0], [clubId]);

  const [motivation, setMotivation] = useState("希望在大学里加入一个能持续成长、也能认识同频伙伴的社团。");
  const [portfolioName, setPortfolioName] = useState("我的作品集.pdf");

  const submitApplication = () => {
    const existing = getStorageItem<ApplicationRecord[]>(storageKeys.applications, initialApplications);
    const nextRecord: ApplicationRecord = {
      id: `apply-${Date.now()}`,
      clubId: selectedClub.id,
      clubName: selectedClub.name,
      status: "待审核",
      submittedAt: new Date().toLocaleString("zh-CN", { hour12: false }),
      notes: ["报名资料已提交", "预计 24 小时内完成审核", `备注：${motivation}`]
    };
    setStorageItem(storageKeys.applications, [nextRecord, ...existing]);
    router.push("/progress");
  };

  return (
    <div className="pb-16">
      <PageHero
        badge="统一报名入口"
        title={`报名 ${selectedClub.name}`}
        description="基础信息自动带出，材料一次上传，提交后直接进入进度页查看状态。"
      />

      <section className="container-shell grid gap-6 lg:grid-cols-[1fr,360px]">
        <Card className="rounded-[32px] border-white/80 bg-white/85 p-6 md:p-8">
          <div className="mb-5 flex items-center gap-3 rounded-3xl bg-[linear-gradient(135deg,#eef8f3,#f8fbff)] p-4">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <div className="text-sm text-muted-foreground">
              平台已经为你自动带出基础信息，你只需要补充申请动机和可选材料。
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <div className="mb-2 text-sm text-muted-foreground">姓名</div>
              <Input value={defaultStudentProfile.name} readOnly />
            </div>
            <div>
              <div className="mb-2 text-sm text-muted-foreground">学号</div>
              <Input value={defaultStudentProfile.studentId} readOnly />
            </div>
            <div>
              <div className="mb-2 text-sm text-muted-foreground">院校</div>
              <Input value={defaultStudentProfile.school} readOnly />
            </div>
            <div>
              <div className="mb-2 text-sm text-muted-foreground">专业</div>
              <Input value={defaultStudentProfile.major} readOnly />
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-2 text-sm text-muted-foreground">申请动机</div>
            <Textarea value={motivation} onChange={(e) => setMotivation(e.target.value)} />
          </div>

          <div className="mt-5">
            <div className="mb-2 text-sm text-muted-foreground">上传材料（可选）</div>
            <button
              type="button"
              onClick={() => setPortfolioName("社团星图-demo-作品集.pdf")}
              className="flex w-full items-center justify-between rounded-[28px] border border-dashed border-primary/40 bg-primary/5 px-4 py-5 text-left transition hover:bg-primary/10"
            >
              <div>
                <div className="font-medium">点击上传作品集 / 简历</div>
                <div className="mt-1 text-sm text-muted-foreground">当前文件：{portfolioName}</div>
              </div>
              <Paperclip className="h-5 w-5 text-primary" />
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button onClick={submitApplication}>
              提交报名
              <Send className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" className="bg-white" onClick={() => router.push(`/clubs/${selectedClub.slug}`)}>
              返回社团详情
            </Button>
          </div>
        </Card>

        <Card className="rounded-[32px] border-white/80 bg-white/85 p-6">
          <h2 className="text-xl font-semibold">报名之前再看一眼</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground">
            <div className="rounded-3xl bg-muted/70 p-4">
              <div className="font-medium text-foreground">社团要求</div>
              <div className="mt-2">{selectedClub.requirements.join("、")}</div>
            </div>
            <div className="rounded-3xl bg-muted/70 p-4">
              <div className="font-medium text-foreground">面试说明</div>
              <div className="mt-2">{selectedClub.interviewNote}</div>
            </div>
            <div className="rounded-3xl bg-muted/70 p-4">
              <div className="font-medium text-foreground">时间投入</div>
              <div className="mt-2">{selectedClub.weeklyCommitment}</div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="container-shell py-10 text-sm text-muted-foreground">正在加载报名信息...</div>}>
      <ApplyContent />
    </Suspense>
  );
}
