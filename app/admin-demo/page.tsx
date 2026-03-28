import { adminMetrics } from "@/lib/data";
import { PageHero } from "@/components/page-hero";
import { Card } from "@/components/ui/card";

export default function AdminDemoPage() {
  return (
    <div className="pb-16">
      <PageHero
        badge="校方端简化后台"
        title="从分散管理走向统一审核、规则公示和数据统筹"
        description="校方端用概览型页面表达监管与分析价值，重点不是复杂后台功能，而是让面试官看到平台能够承接学校层面的治理需求。"
      />

      <section className="container-shell space-y-6">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["社团数量", String(adminMetrics.totalClubs)],
            ["累计报名人数", String(adminMetrics.totalApplications)],
            ["整体录取率", adminMetrics.acceptanceRate],
            ["待审核资质", String(adminMetrics.pendingReviews)]
          ].map(([label, value]) => (
            <Card key={label} className="rounded-[32px] p-6">
              <div className="text-sm text-muted-foreground">{label}</div>
              <div className="mt-3 text-3xl font-semibold text-primary">{value}</div>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr,1fr]">
          <Card className="rounded-[32px] p-6">
            <h2 className="text-xl font-semibold">分类统计</h2>
            <div className="mt-5 space-y-4">
              {adminMetrics.topCategories.map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span>{item.name}</span>
                    <span>{item.value}</span>
                  </div>
                  <div className="h-3 rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${(item.value / 312) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="rounded-[32px] p-6">
            <h2 className="text-xl font-semibold">招新规则公示</h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
              <p>1. 所有社团需在统一窗口完成招新资质审核。</p>
              <p>2. 面试通知需通过平台发送，确保新生可见。</p>
              <p>3. 录取结果与时间节点统一公示，减少信息不对称。</p>
              <p>4. 高活跃招新分类可根据数据做资源倾斜与风险提醒。</p>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
