"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Paperclip, Send } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { clubs, defaultStudentProfile, initialApplications } from "@/lib/data";
import { ApplicationRecord } from "@/lib/types";
import { getStorageItem, setStorageItem, storageKeys } from "@/lib/storage";

export default function ApplyPage({
  searchParams
}: {
  searchParams?: {
    clubId?: string;
  };
}) {
  const router = useRouter();
  const selectedClub = useMemo(
    () => clubs.find((club) => club.id === searchParams?.clubId) ?? clubs[0],
    [searchParams?.clubId]
  );

  const [motivation, setMotivation] = useState("希望在大学里找到能持续成长、又能认识同频伙伴的社团。");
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
        badge="一站式报名"
        title={`报名 ${selectedClub.name}`}
        description="报名页强调“比传统方式更方便”：自动带出基础信息、表单更短、关键要求更透明，并支持材料上传的模拟交互。"
      />

      <section className="container-shell grid gap-6 lg:grid-cols-[1fr,360px]">
        <Card className="rounded-[32px] p-6 md:p-8">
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
            <div className="mb-2 text-sm text-muted-foreground">上传材料（模拟）</div>
            <button
              type="button"
              onClick={() => setPortfolioName("社团星图-demo-作品集.pdf")}
              className="flex w-full items-center justify-between rounded-[28px] border border-dashed border-primary/40 bg-primary/5 px-4 py-5 text-left"
            >
              <div>
                <div className="font-medium">拖拽或点击上传作品 / 简历</div>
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
            <Button variant="outline" onClick={() => router.push(`/clubs/${selectedClub.slug}`)}>
              返回查看社团详情
            </Button>
          </div>
        </Card>

        <Card className="rounded-[32px] p-6">
          <h2 className="text-xl font-semibold">报名前你会看到</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>社团要求：{selectedClub.requirements.join("、")}</p>
            <p>面试说明：{selectedClub.interviewNote}</p>
            <p>时间投入：{selectedClub.weeklyCommitment}</p>
            <p>这页用来体现“统一报名入口”的价值，减少到处加群、重复填表的割裂体验。</p>
          </div>
        </Card>
      </section>
    </div>
  );
}
