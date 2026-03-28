"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, RefreshCcw, Sparkles, Star } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { defaultAnswers } from "@/lib/data";
import { generateRecommendations, getActivityHints, summarizeProfile } from "@/lib/recommendation";
import { getStorageItem, setStorageItem, storageKeys } from "@/lib/storage";
import { QuestionnaireAnswers, RecommendationResult } from "@/lib/types";

export default function RecommendationsPage() {
  const [answers, setAnswers] = useState<QuestionnaireAnswers>(defaultAnswers);
  const [results, setResults] = useState<RecommendationResult[]>([]);

  useEffect(() => {
    const storedAnswers = getStorageItem(storageKeys.questionnaire, defaultAnswers);
    const storedResults = getStorageItem<RecommendationResult[]>(storageKeys.recommendations, []);
    setAnswers(storedAnswers);
    setResults(storedResults.length ? storedResults : generateRecommendations(storedAnswers));
  }, []);

  const profile = useMemo(() => summarizeProfile(answers), [answers]);
  const hints = useMemo(() => getActivityHints(answers), [answers]);
  const topClub = results[0];

  const handleRefresh = () => {
    const refreshed = generateRecommendations(answers);
    setResults(refreshed);
    setStorageItem(storageKeys.recommendations, refreshed);
  };

  return (
    <div className="pb-16">
      <PageHero
        badge="智能推荐结果"
        title="你的社团星图已经生成"
        description="先看最匹配的 Top 1，再对比其余候选社团，几分钟内就能形成清晰判断。"
        aside={
          <Card className="rounded-[28px] bg-white/85 p-5">
            <div className="flex items-center gap-2 text-primary">
              <Sparkles className="h-4 w-4" />
              画像摘要
            </div>
            <h2 className="mt-3 text-xl font-semibold">{profile.headline}</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{profile.detail}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {answers.interests.slice(0, 3).map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
              {answers.goals.slice(0, 2).map((item) => (
                <Badge key={item} className="bg-secondary text-secondary-foreground">
                  {item}
                </Badge>
              ))}
            </div>
          </Card>
        }
      />

      <section className="container-shell space-y-6">
        {topClub && (
          <Card className="overflow-hidden rounded-[36px] border-white/80 bg-[linear-gradient(135deg,rgba(238,250,244,0.98),rgba(241,247,255,0.98))] p-0">
            <div className="grid gap-0 lg:grid-cols-[1.15fr,0.85fr]">
              <div className="space-y-5 p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-white text-primary">Top 1 推荐</Badge>
                  <Badge className="bg-secondary text-secondary-foreground">{topClub.club.category}</Badge>
                </div>
                <div>
                  <h2 className="font-display text-3xl font-semibold md:text-4xl">{topClub.club.name}</h2>
                  <p className="mt-2 text-base leading-7 text-muted-foreground">{topClub.club.tagline}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    ["匹配分", `${topClub.score}`],
                    ["时间投入", topClub.club.weeklyCommitment],
                    ["加入门槛", topClub.club.requiresInterview ? "需面试" : "低门槛"]
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-3xl bg-white/85 p-4">
                      <div className="text-sm text-muted-foreground">{label}</div>
                      <div className="mt-2 text-xl font-semibold text-primary">{value}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 rounded-[30px] bg-white/80 p-5">
                  <div className="flex items-center gap-2 text-sm font-medium text-primary">
                    <Star className="h-4 w-4" />
                    为什么它最适合你
                  </div>
                  {topClub.reasons.slice(0, 3).map((reason) => (
                    <p key={reason} className="text-sm leading-7 text-muted-foreground">
                      {reason}
                    </p>
                  ))}
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link href={`/clubs/${topClub.club.slug}`}>
                    <Button>
                      查看社团详情
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href={`/apply?clubId=${topClub.club.id}`}>
                    <Button variant="outline" className="bg-white/85">
                      直接报名
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="space-y-5 border-t border-white/70 bg-white/55 p-6 md:p-8 lg:border-l lg:border-t-0">
                <div>
                  <div className="text-sm text-muted-foreground">匹配细项</div>
                  <div className="mt-4 space-y-4">
                    {[
                      ["兴趣匹配", topClub.breakdown.interestScore],
                      ["目标匹配", topClub.breakdown.goalScore],
                      ["时间匹配", topClub.breakdown.timeScore],
                      ["门槛匹配", topClub.breakdown.interviewScore],
                      ["专业适配", topClub.breakdown.majorScore],
                      ["性格匹配", topClub.breakdown.personalityScore]
                    ].map(([label, value]) => (
                      <div key={label}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span>{label}</span>
                          <span className="font-medium text-primary">{value}</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-white">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(Number(value) * 4, 100)}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-white/85 p-5">
                  <div className="text-sm text-muted-foreground">你可能也会喜欢</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {hints.map((hint) => (
                      <Badge key={hint} className="bg-accent text-accent-foreground">
                        {hint}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr,320px]">
          <div className="space-y-5">
            {results.slice(1).map((item, index) => (
              <motion.div key={item.club.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                <Card className="rounded-[32px] border-white/80 bg-white/85 p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground">Top {index + 2}</div>
                      <div className="mt-1 flex items-center gap-3">
                        <h2 className="text-2xl font-semibold">{item.club.name}</h2>
                        <Badge className="bg-secondary text-secondary-foreground">{item.club.category}</Badge>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.club.tagline}</p>
                    </div>
                    <div className="rounded-3xl bg-primary/10 px-4 py-3 text-right">
                      <div className="text-sm text-muted-foreground">匹配分</div>
                      <div className="text-3xl font-semibold text-primary">{item.score}</div>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr,0.7fr]">
                    <div className="rounded-3xl bg-muted/70 p-5">
                      <div className="mb-3 text-sm font-medium text-primary">推荐理由</div>
                      <div className="space-y-3 text-sm leading-7 text-muted-foreground">
                        {item.reasons.slice(0, 2).map((reason) => (
                          <p key={reason}>{reason}</p>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-4 rounded-3xl bg-white p-5">
                      <div className="flex flex-wrap gap-2">
                        {item.club.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <p>面试说明：{item.club.interviewNote}</p>
                        <p>活动频率：{item.club.activityFrequency}</p>
                        <p>是否适合新生：{item.club.newbieFriendly ? "适合新生快速体验" : "更适合目标明确的同学"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <Link href={`/clubs/${item.club.slug}`}>
                      <Button className="w-full sm:w-auto">查看详情</Button>
                    </Link>
                    <Link href={`/apply?clubId=${item.club.id}`}>
                      <Button variant="outline" className="w-full bg-white sm:w-auto">
                        报名这个社团
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <Card className="rounded-[30px] border-white/80 bg-white/85 p-5">
              <div className="text-lg font-semibold">继续筛选</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {answers.interests.slice(0, 3).map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
                <Badge className="bg-secondary text-secondary-foreground">{answers.weeklyTime}</Badge>
                <Badge className="bg-secondary text-secondary-foreground">{answers.interviewPreference}</Badge>
              </div>
              <div className="mt-5 flex flex-col gap-3">
                <Button variant="secondary" onClick={handleRefresh}>
                  <RefreshCcw className="mr-2 h-4 w-4" />
                  重新生成结果
                </Button>
                <Link href="/questionnaire">
                  <Button variant="outline" className="w-full bg-white">
                    重新测评
                  </Button>
                </Link>
                <Link href="/clubs">
                  <Button variant="ghost" className="w-full">
                    查看全部社团
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
