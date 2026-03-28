"use client";

import { useMemo, useState } from "react";

import { ClubCard } from "@/components/club-card";
import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { clubs } from "@/lib/data";

const categories = ["全部", "学术", "科技", "文体", "志愿", "兴趣", "媒体"] as const;
const interviewFilters = ["全部", "需面试", "低门槛加入"] as const;
const timeFilters = ["全部", "1 小时以内", "1-3 小时", "3-5 小时", "5 小时以上"] as const;

export default function ClubsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("全部");
  const [interview, setInterview] = useState<(typeof interviewFilters)[number]>("全部");
  const [time, setTime] = useState<(typeof timeFilters)[number]>("全部");

  const filtered = useMemo(
    () =>
      clubs.filter((club) => {
        const matchesSearch =
          club.name.includes(search) ||
          club.tags.some((tag) => tag.includes(search)) ||
          club.intro.includes(search);
        const matchesCategory = category === "全部" || club.category === category;
        const matchesInterview =
          interview === "全部" ||
          (interview === "需面试" ? club.requiresInterview : !club.requiresInterview);
        const matchesTime = time === "全部" || club.weeklyCommitment === time;
        return matchesSearch && matchesCategory && matchesInterview && matchesTime;
      }),
    [search, category, interview, time]
  );

  return (
    <div className="pb-16">
      <PageHero
        badge="社团一站式浏览"
        title="看清每个社团的定位、门槛和投入节奏，才更容易做出报名决定"
        description="列表页重点体现产品的信息组织能力。通过分类、搜索和筛选，帮助新生快速缩小选择范围，避免在海量海报和群聊里迷路。"
      />

      <section className="container-shell space-y-6">
        <Card className="rounded-[32px] p-5">
          <div className="grid gap-4 lg:grid-cols-[1.4fr,1fr,1fr,1fr]">
            <Input placeholder="搜索社团名、标签或活动形式" value={search} onChange={(e) => setSearch(e.target.value)} />
            {[{ label: "分类", data: categories, value: category, setValue: setCategory },
              { label: "加入门槛", data: interviewFilters, value: interview, setValue: setInterview },
              { label: "时间投入", data: timeFilters, value: time, setValue: setTime }].map((group) => (
              <div key={group.label}>
                <div className="mb-2 text-sm text-muted-foreground">{group.label}</div>
                <div className="flex flex-wrap gap-2">
                  {group.data.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => group.setValue(item as never)}
                      className={`rounded-full px-3 py-2 text-sm transition ${
                        group.value === item ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            共找到 <span className="font-semibold text-foreground">{filtered.length}</span> 个社团
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>支持快速比较</Badge>
            <Badge className="bg-secondary text-secondary-foreground">适合演示筛选逻辑</Badge>
          </div>
        </div>

        {filtered.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
        ) : (
          <Card className="rounded-[32px] p-8 text-center">
            <h2 className="text-xl font-semibold">没有找到完全匹配的社团</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              可以放宽筛选条件，或者先去做问卷测评，让系统帮你从目标与时间投入角度重新推荐。
            </p>
          </Card>
        )}
      </section>
    </div>
  );
}
