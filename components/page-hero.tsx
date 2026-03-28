import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";

export function PageHero({
  badge,
  title,
  description,
  aside
}: {
  badge: string;
  title: string;
  description: string;
  aside?: ReactNode;
}) {
  return (
    <section className="container-shell py-8 md:py-12">
      <div className="campus-gradient rounded-[36px] border border-white/70 px-6 py-8 shadow-soft md:px-10 md:py-12">
        <div className="grid gap-6 md:grid-cols-[1.5fr,1fr] md:items-end">
          <div className="space-y-4">
            <Badge className="bg-white/80 text-secondary-foreground">{badge}</Badge>
            <h1 className="font-display text-3xl font-semibold leading-tight md:text-5xl">{title}</h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">{description}</p>
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}
