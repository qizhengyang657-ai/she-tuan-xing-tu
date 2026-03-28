"use client";

import { useEffect, useMemo, useState } from "react";

import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { initialApplications } from "@/lib/data";
import { ApplicationRecord } from "@/lib/types";
import { getStorageItem, storageKeys } from "@/lib/storage";

const statuses = ["全部", "待审核", "面试通知", "结果通知", "已录取", "未录取"] as const;
const timeline = ["已报名", "待审核", "面试通知", "结果通知", "已录取"];

export default function ProgressPage() {
  const [active, setActive] = useState<(typeof statuses)[number]>("全部");
  const [records, setRecords] = useState<ApplicationRecord[]>(initialApplications);

  useEffect(() => {
    setRecords(getStorageItem(storageKeys.applications, initialApplications));
  }, []);

  const filtered = useMemo(
    () => records.filter((record) => active === "全部" || record.status === active),
    [records, active]
  );

  return (
    <div className="pb-16">
      <PageHero
        badge="报名进度透明化"
        title="不是报完就失联，而是让每一步状态和通知都能看见"
        description="进度页是解决新生焦虑感的重要页面。它把报名、审核、面试和结果通知统一收口，显著改善“报了但不知道接下来会发生什么”的体验。"
      />

      <section className="container-shell space-y-6">
        <div className="flex flex-wrap gap-2">
          {statuses.map((status) => (
            <Button
              key={status}
              variant={active === status ? "default" : "outline"}
              size="sm"
              onClick={() => setActive(status)}
            >
              {status}
            </Button>
          ))}
        </div>

        <div className="grid gap-5 xl:grid-cols-[1fr,320px]">
          <div className="space-y-5">
            {filtered.map((record) => (
              <Card key={record.id} className="rounded-[32px] p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">{record.submittedAt}</div>
                    <h2 className="mt-1 text-2xl font-semibold">{record.clubName}</h2>
                  </div>
                  <Badge className="bg-secondary text-secondary-foreground">{record.status}</Badge>
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-5">
                  {timeline.map((item, index) => {
                    const currentIndex = timeline.indexOf(record.status === "未录取" ? "结果通知" : record.status);
                    const done = index <= currentIndex;
                    return (
                      <div
                        key={item}
                        className={`rounded-3xl p-4 text-center text-sm ${
                          done ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {item}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-3xl bg-muted/70 p-5">
                  <div className="font-medium">模拟通知内容</div>
                  <div className="mt-3 space-y-2 text-sm leading-7 text-muted-foreground">
                    {record.interviewAt && <p>面试时间：{record.interviewAt}</p>}
                    {record.notes.map((note) => (
                      <p key={note}>• {note}</p>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="rounded-[32px] p-6">
            <h2 className="text-xl font-semibold">为什么进度追踪是关键能力？</h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
              <p>它把原本分散在群聊、私信、海报上的信息统一收口，减少新生错过通知。</p>
              <p>也让社团和校方更容易统一规范招新节点和通知口径。</p>
              <p>这个模块是产品价值从“推荐”走向“闭环管理”的关键证明。</p>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
