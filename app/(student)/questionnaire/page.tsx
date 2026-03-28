"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ChevronRight, RotateCcw } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { defaultAnswers } from "@/lib/data";
import {
  goalOptions,
  interestOptions,
  interviewOptions,
  majorOptions,
  personalityOptions,
  timeOptions
} from "@/lib/questions";
import { generateRecommendations } from "@/lib/recommendation";
import { QuestionnaireAnswers } from "@/lib/types";
import { setStorageItem, storageKeys } from "@/lib/storage";
import { cn } from "@/lib/utils";

const questions = [
  { key: "interests", title: "兴趣方向（可多选）", type: "multi", options: interestOptions },
  { key: "goals", title: "想获得什么（可多选）", type: "multi", options: goalOptions },
  { key: "weeklyTime", title: "每周可投入时间", type: "single", options: timeOptions },
  { key: "interviewPreference", title: "是否接受面试 / 培训", type: "single", options: interviewOptions },
  { key: "major", title: "专业背景", type: "single", options: majorOptions },
  { key: "personalities", title: "性格偏好（可多选）", type: "multi", options: personalityOptions }
] as const;

export default function QuestionnairePage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<QuestionnaireAnswers>(defaultAnswers);

  const completedCount = useMemo(
    () =>
      questions.filter((question) => {
        const value = answers[question.key as keyof QuestionnaireAnswers];
        return Array.isArray(value) ? value.length > 0 : Boolean(value);
      }).length,
    [answers]
  );

  const progress = Math.round((completedCount / questions.length) * 100);

  const toggleMulti = (key: "interests" | "goals" | "personalities", value: string) => {
    setAnswers((prev) => {
      const existing = prev[key];
      return {
        ...prev,
        [key]: existing.includes(value as never)
          ? existing.filter((item) => item !== value)
          : [...existing, value]
      };
    });
  };

  const setSingle = (key: "weeklyTime" | "interviewPreference" | "major", value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    const recommendations = generateRecommendations(answers);
    setStorageItem(storageKeys.questionnaire, answers);
    setStorageItem(storageKeys.recommendations, recommendations);
    router.push("/recommendations");
  };

  return (
    <div className="pb-16">
      <PageHero
        badge="新生画像测评"
        title="用一份轻量问卷，帮你从“盲选”走向“更适合”"
        description="全部采用预设选项，不需要自由填空。设计目标是降低开始门槛，同时为推荐页提供足够可解释的用户画像信息。"
        aside={
          <Card className="rounded-[28px] bg-white/80 p-5">
            <div className="text-sm text-muted-foreground">当前进度</div>
            <div className="mt-2 text-3xl font-semibold text-primary">{progress}%</div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              完成 {completedCount} / {questions.length} 题。问卷会影响推荐排序和推荐理由解释。
            </p>
          </Card>
        }
      />

      <section className="container-shell grid gap-6 lg:grid-cols-[1fr,320px]">
        <div className="space-y-5">
          {questions.map((question, index) => (
            <motion.div
              key={question.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="rounded-[30px] p-6">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm text-primary">问题 {index + 1}</div>
                    <h2 className="text-xl font-semibold">{question.title}</h2>
                  </div>
                  <Badge className="bg-secondary text-secondary-foreground">
                    {question.type === "multi" ? "可多选" : "单选"}
                  </Badge>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {question.options.map((option) => {
                    const value = answers[question.key as keyof QuestionnaireAnswers];
                    const selected = Array.isArray(value) ? value.includes(option as never) : value === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          question.type === "multi"
                            ? toggleMulti(question.key as "interests" | "goals" | "personalities", option)
                            : setSingle(question.key as "weeklyTime" | "interviewPreference" | "major", option)
                        }
                        className={cn(
                          "flex items-center justify-between rounded-3xl border px-4 py-4 text-left transition",
                          selected
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-white hover:border-primary/50"
                        )}
                      >
                        <span className="font-medium">{option}</span>
                        <span
                          className={cn(
                            "flex h-6 w-6 items-center justify-center rounded-full border",
                            selected ? "border-primary bg-primary text-white" : "border-border"
                          )}
                        >
                          {selected && <Check className="h-4 w-4" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <Card className="rounded-[30px] p-5">
            <div className="text-lg font-semibold">为什么这样设计问卷？</div>
            <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
              <p>用预设选项替代自由填写，降低新生的理解成本和作答成本。</p>
              <p>问题围绕“兴趣、目标、时间、门槛偏好”展开，能直接转成推荐排序和解释话术。</p>
              <p>这些维度也是后续报名体验和活跃度管理的关键输入。</p>
            </div>
          </Card>

          <Card className="rounded-[30px] p-5">
            <div className="text-lg font-semibold">快速体验</div>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              页面已预置一组校园感较强的示例答案，便于面试现场直接提交查看推荐效果。
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <Button onClick={handleSubmit}>
                生成我的推荐结果
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={() => setAnswers(defaultAnswers)}>
                <RotateCcw className="mr-2 h-4 w-4" />
                恢复默认示例
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
