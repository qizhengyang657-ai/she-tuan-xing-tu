import Link from "next/link";
import { ArrowRight, ChevronRight, LayoutDashboard, MessageCircleQuestion, Sparkles, Workflow } from "lucide-react";

import { ClubCard } from "@/components/club-card";
import { SectionTitle } from "@/components/section-title";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { clubs } from "@/lib/data";

const featureCards = [
  { title: "一站式了解社团", desc: "热门社团、活动形式、加入门槛和时间投入统一呈现，不用再到处翻群公告。" },
  { title: "先测评，再做选择", desc: "先看自己更适合什么，再从推荐结果中判断哪些社团值得重点了解。" },
  { title: "报名更轻、更顺手", desc: "基础信息自动带出，统一入口完成报名，让招新流程不再重复填写。" },
  { title: "进度与问答更透明", desc: "状态追踪和互助问答放在同一个平台里，新生始终知道下一步。" }
];

const journey = [
  { step: "01", title: "轻问卷", desc: "2 分钟完成画像测评" },
  { step: "02", title: "看推荐", desc: "Top 5 社团直接可见" },
  { step: "03", title: "比详情", desc: "快速判断门槛与节奏" },
  { step: "04", title: "一键报名", desc: "统一入口完成提交" },
  { step: "05", title: "查进度", desc: "审核、面试、结果都可见" }
];

const showcaseCards = [
  { label: "推荐逻辑", value: "6 维度", note: "兴趣、目标、时间、门槛、专业、性格" },
  { label: "精选社团", value: "12 个", note: "科技、学术、志愿、媒体、文体、兴趣" },
  { label: "核心链路", value: "5 步", note: "从测评到进度追踪完整闭环" }
];

export default function HomePage() {
  return (
    <div className="pb-16">
      <section className="container-shell py-8 md:py-12">
        <div className="relative overflow-hidden rounded-[40px] border border-white/70 bg-[linear-gradient(135deg,rgba(245,253,248,0.98),rgba(235,247,255,0.96))] px-6 py-8 shadow-soft md:px-10 md:py-14">
          <div className="absolute -right-12 top-8 h-48 w-48 rounded-full bg-[#ffe4b8]/70 blur-3xl" />
          <div className="absolute left-0 top-16 h-40 w-40 rounded-full bg-[#c8f0df]/80 blur-3xl" />
          <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
            <div className="relative z-10 space-y-6">
              <Badge className="bg-white/90 text-secondary-foreground">社团招新智能匹配平台</Badge>
              <div className="space-y-4">
                <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
                  社团星图
                  <span className="mt-2 block text-primary">帮新生更快找到真正适合自己的社团</span>
                </h1>
                <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                  把社团信息、智能推荐、统一报名、进度追踪和互助问答放进同一个入口，让“看不懂、选不准、报得累、等不到消息”的招新体验变得更清爽。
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
                  <Button variant="outline" size="lg" className="w-full bg-white/80 sm:w-auto">
                    查看热门社团
                  </Button>
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {showcaseCards.map((item) => (
                  <Card key={item.label} className="rounded-[28px] bg-white/75 p-4">
                    <div className="text-sm text-muted-foreground">{item.label}</div>
                    <div className="mt-2 text-2xl font-semibold text-primary">{item.value}</div>
                    <div className="mt-1 text-xs leading-5 text-muted-foreground">{item.note}</div>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="relative z-10 overflow-hidden rounded-[34px] border-white/80 bg-white/80 p-0">
              <div className="border-b border-border/70 bg-white/75 px-5 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">新生体验</div>
                    <div className="text-xl font-semibold">今日推荐速览</div>
                  </div>
                  <Badge className="bg-[#e8f7f1] text-primary">实时体验</Badge>
                </div>
              </div>
              <div className="space-y-4 p-5">
                <div className="rounded-[28px] bg-[linear-gradient(135deg,#eaf8f1,#f7fbff)] p-5">
                  <div className="text-sm text-muted-foreground">推荐关键词</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["编程科技", "作品积累", "接受简单面试", "3-5 小时投入"].map((item) => (
                      <Badge key={item} className="bg-white text-foreground">
                        {item}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-4 rounded-3xl bg-white/90 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-muted-foreground">匹配度最高</div>
                        <div className="text-xl font-semibold">AIGC 创作工坊</div>
                      </div>
                      <div className="rounded-2xl bg-primary px-3 py-2 text-lg font-semibold text-white">96</div>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      适合想做作品、对 AI 工具有兴趣、又希望报名门槛不过高的新生。
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {journey.map((item) => (
                    <div key={item.step} className="rounded-3xl bg-muted/65 p-4">
                      <div className="text-xs font-semibold text-primary">{item.step}</div>
                      <div className="mt-1 font-medium">{item.title}</div>
                      <div className="mt-1 text-sm text-muted-foreground">{item.desc}</div>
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
          eyebrow="核心能力"
          title="不只是列社团，而是把选择、报名与后续体验做顺"
          description="从第一次浏览到最终加入，信息获取、推荐、报名与进度追踪在同一条链路里完成。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((item, index) => (
            <Card key={item.title} className="rounded-[30px] border-white/80 bg-white/80 p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                {index === 0 && <Workflow className="h-5 w-5" />}
                {index === 1 && <Sparkles className="h-5 w-5" />}
                {index === 2 && <LayoutDashboard className="h-5 w-5" />}
                {index === 3 && <MessageCircleQuestion className="h-5 w-5" />}
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-shell py-10">
        <div className="grid gap-6 lg:grid-cols-[1fr,1.1fr]">
          <Card className="rounded-[32px] border-white/80 bg-white/80 p-6 md:p-8">
            <SectionTitle
              eyebrow="体验流程"
              title="新生视角下，整个选择过程更短、更清晰、更有把握"
              description="先快速认识自己，再看最匹配的社团，然后统一报名并持续接收状态更新。"
            />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                { icon: <Sparkles className="h-5 w-5" />, title: "画像测评", desc: "用预设选项快速采集兴趣、目标与时间偏好。" },
                { icon: <Workflow className="h-5 w-5" />, title: "智能推荐", desc: "生成 Top 5 结果，并给出每个社团的匹配理由。" },
                { icon: <LayoutDashboard className="h-5 w-5" />, title: "报名追踪", desc: "统一报名、统一通知、统一查看状态变化。" }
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

          <Card className="rounded-[32px] border-white/80 bg-white/80 p-6 md:p-8">
            <SectionTitle
              eyebrow="平台结构"
              title="学生体验是核心入口，管理者工作台补齐真实产品闭环"
              description="学生负责探索和报名，社团管理者负责查看报名、推进面试和更新结果，角色结构更清晰。"
            />
            <div className="mt-8 space-y-3">
              {[
                ["学生端", "测评、推荐、社团详情、报名、进度、互助问答"],
                ["社团管理者", "查看报名学生、筛选状态、发送面试通知、更新录取结果"]
              ].map(([title, desc]) => (
                <div key={title} className="flex items-center justify-between gap-4 rounded-3xl bg-muted/70 p-4">
                  <div>
                    <div className="font-medium">{title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{desc}</div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-primary" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="container-shell py-10">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle
            eyebrow="精选社团"
            title="先看到真实、完整的社团信息，推荐才更有说服力"
            description="社团卡片展示门槛、时间、活动频率和标签，方便快速比较。"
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
        <Card className="rounded-[36px] border-white/80 bg-[linear-gradient(135deg,rgba(243,252,247,0.95),rgba(247,249,255,0.95))] p-6 md:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr,auto] lg:items-center">
            <div>
              <Badge className="bg-white/90 text-secondary-foreground">角色入口</Badge>
              <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">学生探索与社团管理，都能从这里自然进入</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                学生可以继续测评与报名，社团管理者则可以登录后直接进入工作台，查看报名与处理招新流程。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/login">
                <Button variant="secondary">登录</Button>
              </Link>
              <Link href="/manager">
                <Button variant="outline" className="bg-white/80">
                  管理后台
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
