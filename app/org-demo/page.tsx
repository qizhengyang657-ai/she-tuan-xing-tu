import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function OrgDemoPage() {
  return (
    <div className="pb-16">
      <PageHero
        badge="社团端简化后台"
        title="让面试官看到这不是单点推荐，而是完整的招新协同产品"
        description="社团端不做复杂权限系统，重点展示发布信息、查看报名名单、状态筛选和批量发送面试通知等核心能力。"
      />
      <section className="container-shell grid gap-6 xl:grid-cols-[1fr,1fr]">
        <Card className="rounded-[32px] p-6">
          <h2 className="text-xl font-semibold">发布 / 编辑招新信息</h2>
          <div className="mt-4 space-y-3">
            {["招新简介", "活动时间安排", "面试说明", "可招募方向"].map((item) => (
              <div key={item} className="rounded-3xl bg-muted/70 p-4 text-sm text-muted-foreground">
                {item}：已配置，可直接对外展示
              </div>
            ))}
          </div>
        </Card>
        <Card className="rounded-[32px] p-6">
          <h2 className="text-xl font-semibold">报名名单</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {["全部", "待审核", "面试通知", "已录取"].map((item) => (
              <Badge key={item} className={item === "待审核" ? "bg-primary text-white" : ""}>
                {item}
              </Badge>
            ))}
          </div>
          <div className="mt-4 space-y-3 text-sm">
            {[
              ["林知夏", "作品方向：内容运营", "待审核"],
              ["陈一帆", "作品方向：AIGC 共创", "面试通知"],
              ["吴可心", "作品方向：视觉设计", "已录取"]
            ].map(([name, note, status]) => (
              <div key={name} className="flex items-center justify-between rounded-3xl bg-muted/70 p-4">
                <div>
                  <div className="font-medium">{name}</div>
                  <div className="text-muted-foreground">{note}</div>
                </div>
                <Badge>{status}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card className="rounded-[32px] p-6">
          <h2 className="text-xl font-semibold">批量发送面试通知（模拟）</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            支持按状态筛选后统一发送时间、地点和准备要求，减少社团重复通知成本。
          </p>
        </Card>
        <Card className="rounded-[32px] p-6">
          <h2 className="text-xl font-semibold">录取名单总览</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            可以快速查看录取结果，配合平台通知和进度页完成闭环触达。
          </p>
        </Card>
      </section>
    </div>
  );
}
