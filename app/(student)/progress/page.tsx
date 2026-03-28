"use client";

import { useEffect, useMemo, useState } from "react";

import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { initialApplications } from "@/lib/data";
import { getStorageItem, storageKeys } from "@/lib/storage";
import { ApplicationRecord } from "@/lib/types";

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
        badge="报名进度"
        title="从提交报名到结果通知，所有状态都在这里"
        description="不用再担心群消息被淹没。每一条报名记录都能看到当前状态、通知内容和下一步安排。"
      />

      <section className="container-shell space-y-6">
        <div className="flex flex-wrap gap-2">
          {statuses.map((status) => (
            <Button
              key={status}
              variant={active === status ? "default" : "outline"}
              size="sm"
              className={active !== status ? "bg-white/80" : ""}
              onClick={() => setActive(status)}
            >
              {status}
            </Button>
          ))}
        </div>

        <div className="grid gap-5 xl:grid-cols-[1fr,320px]">
          <div className="space-y-5">
            {filtered.map((record) => (
              <Card key={record.id} className="rounded-[32px] border-white/80 bg-white/85 p-6">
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
                        className={`rounded-3xl p-4 text-center text-sm font-medium ${
                          done ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {item}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-3xl bg-muted/70 p-5">
                  <div className="font-medium">最新通知</div>
                  <div className="mt-3 space-y-2 text-sm leading-7 text-muted-foreground">
                    {record.interviewAt && <p>面试时间：{record.interviewAt}</p>}
                    {record.notes.map((note) => (
                      <p key={note}>- {note}</p>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="rounded-[32px] border-white/80 bg-white/85 p-6">
            <h2 className="text-xl font-semibold">我的报名概况</h2>
            <div className="mt-4 grid gap-3">
              <div className="rounded-3xl bg-muted/70 p-4">
                <div className="text-sm text-muted-foreground">累计报名</div>
                <div className="mt-2 text-2xl font-semibold text-primary">{records.length}</div>
              </div>
              <div className="rounded-3xl bg-muted/70 p-4">
                <div className="text-sm text-muted-foreground">当前待处理</div>
                <div className="mt-2 text-2xl font-semibold text-primary">
                  {records.filter((item) => item.status === "待审核" || item.status === "面试通知").length}
                </div>
              </div>
              <div className="rounded-3xl bg-[linear-gradient(135deg,#eef8f2,#f8fbff)] p-4 text-sm leading-7 text-muted-foreground">
                平台会把报名、审核、面试和结果通知集中展示，后续只需要从这里查看进展。
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
