import Link from "next/link";
import { ArrowRight, Building2, ChevronRight, Landmark, MessageCircleQuestion, Sparkles, Workflow } from "lucide-react";

import { ClubCard } from "@/components/club-card";
import { SectionTitle } from "@/components/section-title";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { clubs } from "@/lib/data";
import { recommendationLogicSummary } from "@/lib/recommendation";

const featureCards = [
  {
    title: "一站式信息获取",
    desc: "不再到处翻群公告和海报，新生在一个入口看懂招新信息、活动方式和加入门槛。"
  },
  {
    title: "问卷驱动智能推荐",
    desc: "用轻量问卷替代盲选，把兴趣、目标、时间与社团特征做结构化匹配。"
  },
  {
    title: "报名进度透明",
    desc: "从已报名到面试通知、结果通知，全程可见，减少错过和不确定感。"
  },
  {
    title: "留言互助问答",
    desc: "新生问题可被同学和负责人快速回应，降低咨询门槛，减轻重复答疑。"
  }
];

const journey = [
  { step: "01", title: "2 分钟问卷", desc: "只用预设选项采集画像，低门槛开始体验。" },
  { step: "02", title: "Top 5 推荐", desc: "给出排序结果，并解释为什么这些社团更适合你。" },
  { step: "03", title: "详情对比", desc: "看懂社团定位、时间投入、面试要求和过往活动。" },
  { step: "04", title: "一键报名", desc: "自动带出基础信息，减少重复填写。" },
  { step: "05", title: "透明追踪", desc: "查看审核、面试、结果通知，减少信息不透明。" }
];

export default function HomePage() {
  return (
    <div className="pb-16">
      <section className="container-shell py-8 md:py-12">
        <div className="campus-gradient bg-grid rounded-[40px] border border-white/70 px-6 py-8 shadow-soft md:px-10 md:py-14">
          <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
            <div className="space-y-6">
              <Badge className="bg-white/85 text-secondary-foreground">校园产品 + 智能推荐 + 招新管理</Badge>
              <div className="space-y-4">
                <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
                  社团星图
                  <span className="block text-primary">让新生不再靠“盲选”加入社团</span>
                </h1>
                <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                  一个面向高校新生的社团招新智能匹配平台。它把信息获取、画像测评、可解释推荐、便捷报名与进度追踪串成一条清晰产品链路，让面试官 3 分钟就能看到完整价值。
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/questionnaire">
                  <Button size="lg" className="w-full sm:w-auto">
                    开始测测我适合什么社团
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/clubs">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    查看热门社团
                  </Button>
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["12 个", "精选社团类型"],
                  ["5 步", "新生完整主链路"],
                  ["6 维度", "可解释推荐规则"]
                ].map(([value, label]) => (
                  <Card key={label} className="rounded-3xl bg-white/75 p-4">
                    <div className="text-2xl font-semibold text-primary">{value}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{label}</div>
                  </Card>
                ))}
              </div>
            </div>
            <Card className="rounded-[32px] p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">新生体验入口</div>
                    <div className="text-xl font-semibold">今日推荐路径</div>
                  </div>
                  <Badge className="bg-accent text-accent-foreground">Demo 主线</Badge>
                </div>
                <div className="space-y-3">
                  {journey.map((item) => (
                    <div key={item.step} className="flex gap-3 rounded-3xl bg-muted/70 p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white font-semibold text-primary">
                        {item.step}
                      </div>
                      <div>
                        <div className="font-medium">{item.title}</div>
                        <div className="text-sm leading-6 text-muted-foreground">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="container-shell py-10">
        <SectionTitle
          eyebrow="产品亮点"
          title="面向面试展示设计，让产品结构和用户价值一眼可见"
          description="首页先讲清楚这不是普通社团列表，而是一套围绕“新生报名体验”设计的智能匹配与招新协同产品。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((item, index) => (
            <Card key={item.title} className="rounded-[30px] p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                {index === 0 && <Workflow className="h-5 w-5" />}
                {index === 1 && <Sparkles className="h-5 w-5" />}
                {index === 2 && <MessageCircleQuestion className="h-5 w-5" />}
                {index === 3 && <Building2 className="h-5 w-5" />}
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-shell py-10">
        <div className="grid gap-6 lg:grid-cols-[1fr,1.1fr]">
          <Card className="rounded-[32px] p-6 md:p-8">
            <SectionTitle
              eyebrow="产品结构"
              title="三端协同，但视觉与交互重心始终放在新生端"
              description="社团星图不是单点页面，而是围绕招新全流程搭建的产品结构。首页通过结构图帮助面试官快速理解角色与业务闭环。"
            />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  icon: <Sparkles className="h-5 w-5" />,
                  title: "新生端",
                  desc: "测评、推荐、社团详情、报名、进度追踪、留言问答"
                },
                {
                  icon: <Building2 className="h-5 w-5" />,
                  title: "社团端",
                  desc: "发布招新信息、查看报名名单、批量通知、录取名单"
                },
                {
                  icon: <Landmark className="h-5 w-5" />,
                  title: "校方端",
                  desc: "资质审核、数据看板、分类统计、规则公示"
                }
              ].map((item) => (
                <div key={item.title} className="rounded-3xl bg-muted/70 p-5">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-primary">
                    {item.icon}
                  </div>
                  <div className="font-semibold">{item.title}</div>
                  <div className="mt-2 text-sm leading-6 text-muted-foreground">{item.desc}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="rounded-[32px] p-6 md:p-8">
            <SectionTitle
              eyebrow="AI 产品思维"
              title="推荐逻辑不是“假装很智能”，而是可展示、可解释、可落地"
              description="Demo 采用前端可运行的规则引擎：用 6 个维度做权重匹配，并把理由展示给用户，强化透明度与信任感。"
            />
            <div className="mt-8 space-y-3">
              {recommendationLogicSummary.map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-4 rounded-3xl bg-muted/70 p-4">
                  <div>
                    <div className="font-medium">{item.label}</div>
                    <div className="mt-1 text-sm leading-6 text-muted-foreground">{item.desc}</div>
                  </div>
                  <Badge className="shrink-0 bg-white text-primary">{item.weight}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="container-shell py-10">
        <SectionTitle
          eyebrow="核心链路"
          title="新生从“不了解”到“安心报名”，每一步都在解决真实痛点"
          description="问卷减少盲选，推荐解释提升信任，一键报名降低门槛，进度追踪解决信息不透明，留言问答降低咨询成本。"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-5">
          {journey.map((item) => (
            <Card key={item.step} className="rounded-[28px] p-5">
              <div className="text-sm font-semibold text-primary">{item.step}</div>
              <div className="mt-2 text-lg font-semibold">{item.title}</div>
              <div className="mt-2 text-sm leading-6 text-muted-foreground">{item.desc}</div>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-shell py-10">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle
            eyebrow="精选社团"
            title="用真实感较强的社团信息，让演示更像一款可上线产品"
            description="每个社团都包含定位、活动形式、招新要求、投入强度和推荐特征，方便在列表和详情页进行比较。"
          />
          <Link href="/clubs" className="hidden items-center gap-2 text-sm font-medium text-primary md:inline-flex">
            查看全部社团
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {clubs.slice(0, 6).map((club) => (
            <ClubCard key={club.id} club={club} />
          ))}
        </div>
      </section>

      <section className="container-shell py-10">
        <Card className="rounded-[36px] campus-gradient p-6 md:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr,auto] lg:items-center">
            <div>
              <Badge className="bg-white/80 text-secondary-foreground">结构完整性演示</Badge>
              <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">除了新生主线，也能顺手展示产品闭环</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                面试时如果想进一步说明平台价值，可以继续打开社团端和校方端演示页，快速展示发布、通知、审核与数据统筹能力。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/org-demo">
                <Button variant="secondary">社团端演示入口</Button>
              </Link>
              <Link href="/admin-demo">
                <Button variant="outline">校方端演示入口</Button>
              </Link>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
