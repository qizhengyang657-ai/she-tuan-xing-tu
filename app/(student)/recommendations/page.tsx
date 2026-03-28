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
import { QuestionnaireAnswers, RecommendationResult } from "@/lib/types";
import { getStorageItem, setStorageItem, storageKeys } from "@/lib/storage";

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

  const handleRefresh = () => {
    const refreshed = generateRecommendations(answers);
    setResults(refreshed);
    setStorageItem(storageKeys.recommendations, refreshed);
  };

  return (
    <div className="pb-16">
      <PageHero
        badge="AI 智能推荐结果"
        title="这是你的社团星图：排序、理由和报名建议都一目了然"
        description="核心页重点表达两件事：一是推荐不是随机推卡片，而是基于规则引擎做排序；二是每个结果都告诉你“为什么适合你”，帮助用户建立信任。"
        aside={
          <Card className="rounded-[28px] bg-white/80 p-5">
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

      <section className="container-shell grid gap-6 lg:grid-cols-[1fr,320px]">
        <div className="space-y-5">
          {results.map((item, index) => (
            <motion.div
              key={item.club.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="rounded-[32px] p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">Top {index + 1}</div>
                    <div className="mt-1 flex items-center gap-3">
                      <h2 className="text-2xl font-semibold">{item.club.name}</h2>
                      <Badge className="bg-secondary text-secondary-foreground">{item.club.category}</Badge>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.club.tagline}</p>
                  </div>
                  <div className="rounded-3xl bg-primary/10 px-4 py-3 text-right">
                    <div className="text-sm text-muted-foreground">匹配分数</div>
                    <div className="text-3xl font-semibold text-primary">{item.score}</div>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr,0.7fr]">
                  <div className="rounded-3xl bg-muted/70 p-5">
                    <div className="mb-3 flex items-center gap-2 text-sm font-medium text-primary">
                      <Star className="h-4 w-4" />
                      推荐理由解释
                    </div>
                    <div className="space-y-3 text-sm leading-7 text-muted-foreground">
                      {item.reasons.map((reason) => (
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
                      <p>面试要求：{item.club.interviewNote}</p>
                      <p>活动频率：{item.club.activityFrequency}</p>
                      <p>时间投入：{item.club.weeklyCommitment}</p>
                      <p>新生适配：{item.club.newbieFriendly ? "适合新生快速融入" : "更适合目标明确的同学"}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    ["兴趣匹配", item.breakdown.interestScore],
                    ["目标匹配", item.breakdown.goalScore],
                    ["时间/门槛", item.breakdown.timeScore + item.breakdown.interviewScore]
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-3xl bg-white p-4">
                      <div className="text-sm text-muted-foreground">{label}</div>
                      <div className="mt-2 text-2xl font-semibold text-primary">{value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Link href={`/clubs/${item.club.slug}`}>
                    <Button className="w-full sm:w-auto">
                      查看社团详情
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href={`/apply?clubId=${item.club.id}`}>
                    <Button variant="outline" className="w-full sm:w-auto">
                      一键报名这个社团
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <Card className="rounded-[30px] p-5">
            <div className="text-lg font-semibold">你可能喜欢的活动类型</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {hints.map((hint) => (
                <Badge key={hint} className="bg-accent text-accent-foreground">
                  {hint}
                </Badge>
              ))}
            </div>
          </Card>
          <Card className="rounded-[30px] p-5">
            <div className="text-lg font-semibold">为什么推荐解释很重要？</div>
            <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground">
              <p>它能让用户知道平台不是“乱推”，而是在理解他的兴趣、目标与投入边界。</p>
              <p>解释越清楚，用户越愿意继续点进详情和报名，从而提升转化与满意度。</p>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              <Button variant="secondary" onClick={handleRefresh}>
                <RefreshCcw className="mr-2 h-4 w-4" />
                重新计算推荐
              </Button>
              <Link href="/questionnaire">
                <Button variant="outline" className="w-full">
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
      </section>
    </div>
  );
}
