import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, GraduationCap, MessageSquareText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Club } from "@/lib/types";

export function ClubCard({ club }: { club: Club }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="relative h-44 w-full">
        <Image src={club.coverImage} alt={club.name} fill className="object-cover" />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs text-muted-foreground">{club.category}</div>
            <h3 className="text-xl font-semibold">{club.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{club.tagline}</p>
          </div>
          <Badge>{club.newbieFriendly ? "新生友好" : "成长型社团"}</Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          {club.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock3 className="h-4 w-4" />
            {club.weeklyCommitment}
          </div>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            {club.requiresInterview ? "需面试" : "低门槛加入"}
          </div>
          <div className="col-span-2 flex items-center gap-2">
            <MessageSquareText className="h-4 w-4" />
            {club.activityFrequency}
          </div>
        </div>
        <Link href={`/clubs/${club.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-primary">
          查看详情
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </Card>
  );
}
