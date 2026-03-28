import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, GraduationCap, MessageSquareText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Club } from "@/lib/types";

export function ClubCard({ club }: { club: Club }) {
  return (
    <Card className="overflow-hidden rounded-[30px] border-white/80 bg-white/85 p-0 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative h-44 w-full">
        <Image
          src={club.coverImage}
          alt={club.name}
          fill
          className="object-cover saturate-[.92] contrast-[.98] brightness-[.98]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        <div className="absolute left-4 top-4">
          <Badge className="bg-white/90 text-foreground">{club.category}</Badge>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold">{club.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{club.tagline}</p>
          </div>
          <Badge className={club.newbieFriendly ? "bg-secondary text-secondary-foreground" : ""}>
            {club.newbieFriendly ? "新生友好" : "成长型社团"}
          </Badge>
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
