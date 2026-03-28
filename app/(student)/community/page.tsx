"use client";

import { useEffect, useMemo, useState } from "react";
import { Flame, SendHorizontal } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { communityPosts } from "@/lib/data";
import { getStorageItem, setStorageItem, storageKeys } from "@/lib/storage";

const sortOptions = ["热门", "最新"] as const;
const categoryOptions = ["全部", "综合", "学术", "科技", "文体", "志愿", "兴趣", "媒体"] as const;

export default function CommunityPage() {
  const [sort, setSort] = useState<(typeof sortOptions)[number]>("热门");
  const [category, setCategory] = useState<(typeof categoryOptions)[number]>("全部");
  const [draftTitle, setDraftTitle] = useState("新生第一学期一般参加几个社团比较合适？");
  const [draftContent, setDraftContent] = useState("更担心时间分配和面试撞期，想听听大家是怎么安排的。");

  useEffect(() => {
    const draft = getStorageItem(storageKeys.communityDrafts, {
      title: "新生第一学期一般参加几个社团比较合适？",
      content: "更担心时间分配和面试撞期，想听听大家是怎么安排的。"
    });
    setDraftTitle(draft.title);
    setDraftContent(draft.content);
  }, []);

  useEffect(() => {
    setStorageItem(storageKeys.communityDrafts, { title: draftTitle, content: draftContent });
  }, [draftTitle, draftContent]);

  const posts = useMemo(() => {
    const filtered = communityPosts.filter((post) => category === "全部" || post.clubCategory === category);
    return [...filtered].sort((a, b) => (sort === "热门" ? b.likes - a.likes : 0));
  }, [sort, category]);

  return (
    <div className="pb-16">
      <PageHero
        badge="留言互助问答"
        title="有疑问先来这里问，不用一个人到处找答案"
        description="新生、学长学姐和社团负责人都可以在这里交流经验。热门问题会持续沉淀，降低咨询门槛。"
      />

      <section className="container-shell grid gap-6 xl:grid-cols-[1fr,360px]">
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {sortOptions.map((item) => (
              <Button key={item} size="sm" variant={sort === item ? "default" : "outline"} onClick={() => setSort(item)}>
                {item}
              </Button>
            ))}
            {categoryOptions.map((item) => (
              <Button key={item} size="sm" variant={category === item ? "secondary" : "ghost"} onClick={() => setCategory(item)}>
                {item}
              </Button>
            ))}
          </div>

          {posts.map((post) => (
            <Card key={post.id} className="rounded-[32px] border-white/80 bg-white/85 p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{post.clubCategory}</Badge>
                <Badge className="bg-secondary text-secondary-foreground">{post.role}</Badge>
                <div className="flex items-center gap-1 text-sm text-primary">
                  <Flame className="h-4 w-4" />
                  {post.likes}
                </div>
                <div className="text-sm text-muted-foreground">{post.createdAt}</div>
              </div>
              <h2 className="mt-3 text-xl font-semibold">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{post.content}</p>
              <div className="mt-5 space-y-3">
                {post.replies.map((reply, index) => (
                  <div key={`${reply.author}-${index}`} className="rounded-3xl bg-muted/70 p-4">
                    <div className="text-sm font-medium">
                      {reply.author} · {reply.role}
                    </div>
                    <div className="mt-2 text-sm leading-7 text-muted-foreground">{reply.content}</div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <Card className="rounded-[32px] border-white/80 bg-white/85 p-6 xl:sticky xl:top-24 xl:self-start">
          <h2 className="text-xl font-semibold">我也想问</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            草稿会自动保留。你可以先把问题记下来，确认后再发布，适合面试现场演示完整互动感。
          </p>
          <div className="mt-5 space-y-4">
            <Input value={draftTitle} onChange={(e) => setDraftTitle(e.target.value)} />
            <Textarea value={draftContent} onChange={(e) => setDraftContent(e.target.value)} />
            <Button className="w-full">
              发布提问
              <SendHorizontal className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
}
