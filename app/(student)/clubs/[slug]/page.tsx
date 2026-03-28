import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarRange, Clock3, HelpCircle, Sparkles, Users } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { clubs } from "@/lib/data";

export default function ClubDetailPage({ params }: { params: { slug: string } }) {
  const club = clubs.find((item) => item.slug === params.slug);
  if (!club) notFound();

  return (
    <div className="pb-16">
      <PageHero
        badge={`${club.category}社团详情`}
        title={club.name}
        description={`${club.intro} 这一页重点用来帮助用户从“有点心动”走到“愿意报名”，所以会完整展示定位、活动、门槛和 FAQ。`}
        aside={
          <Card className="rounded-[28px] bg-white/80 p-5">
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>面试 / 培训：{club.interviewNote}</p>
              <p>每周投入：{club.weeklyCommitment}</p>
              <p>活动频率：{club.activityFrequency}</p>
              <p>咨询时段：{club.contactWindow}</p>
            </div>
            <Link href={`/apply?clubId=${club.id}`} className="mt-5 block">
              <Button className="w-full">立即报名</Button>
            </Link>
          </Card>
        }
      />

      <section className="container-shell grid gap-6 lg:grid-cols-[1.25fr,0.75fr]">
        <div className="space-y-6">
          <Card className="overflow-hidden p-0">
            <div className="relative h-64 w-full md:h-80">
              <Image src={club.coverImage} alt={club.name} fill className="object-cover" />
            </div>
            <div className="space-y-5 p-6">
              <div className="flex flex-wrap gap-2">
                {club.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
              <div>
                <h2 className="text-2xl font-semibold">社团定位</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{club.positioning}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold">往期活动</h3>
                <div className="mt-3 grid gap-3 md:grid-cols-3">
                  {club.pastActivities.map((activity) => (
                    <div key={activity} className="rounded-3xl bg-muted/70 p-4 text-sm leading-6 text-muted-foreground">
                      {activity}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <div className="grid gap-5 md:grid-cols-2">
            <Card className="rounded-[30px] p-6">
              <div className="mb-4 flex items-center gap-2 text-primary">
                <Users className="h-4 w-4" />
                招新要求
              </div>
              <ul className="space-y-3 text-sm leading-7 text-muted-foreground">
                {club.requirements.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </Card>
            <Card className="rounded-[30px] p-6">
              <div className="mb-4 flex items-center gap-2 text-primary">
                <Sparkles className="h-4 w-4" />
                活动形式
              </div>
              <ul className="space-y-3 text-sm leading-7 text-muted-foreground">
                {club.activityFormats.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </Card>
          </div>

          <Card className="rounded-[30px] p-6">
            <div className="mb-4 flex items-center gap-2 text-primary">
              <HelpCircle className="h-4 w-4" />
              常见问题
            </div>
            <div className="space-y-4">
              {club.faq.map((item) => (
                <div key={item.question} className="rounded-3xl bg-muted/70 p-4">
                  <div className="font-medium">{item.question}</div>
                  <div className="mt-2 text-sm leading-7 text-muted-foreground">{item.answer}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Card className="rounded-[30px] p-6">
            <div className="grid gap-4">
              <div className="flex items-center gap-3 rounded-3xl bg-muted/70 p-4">
                <Clock3 className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">每周投入参考</div>
                  <div className="font-semibold">{club.weeklyCommitment}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-3xl bg-muted/70 p-4">
                <CalendarRange className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">活动频率</div>
                  <div className="font-semibold">{club.activityFrequency}</div>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              这一区域在面试展示里很关键，因为它把“是否适合新生”和“加入后会发生什么”说得足够具体。
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Link href={`/apply?clubId=${club.id}`}>
                <Button className="w-full">一键报名</Button>
              </Link>
              <Link href="/community">
                <Button variant="outline" className="w-full">
                  去留言问答区提问
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
