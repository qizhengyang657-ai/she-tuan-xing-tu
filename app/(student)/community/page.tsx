"use client";

import { useEffect, useMemo, useState } from "react";
import { SendHorizontal } from "lucide-react";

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
  const [draftTitle, setDraftTitle] = useState("我也想问：新生第一学期参加几个社团更合适？");
  const [draftContent, setDraftContent] = useState("更担心时间分配和面试撞期，想听听大家的经验。");

  useEffect(() => {
    const draft = getStorageItem(storageKeys.communityDrafts, {
      title: "我也想问：新生第一学期参加几个社团更合适？",
      content: "更担心时间分配和面试撞期，想听听大家的经验。"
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
        title="把咨询从“找不到人问”变成“任何阶段都能被及时回应”"
        description="问答页不是附属模块，而是降低咨询门槛、承接犹豫用户的重要场景。它对新生端转化和社团端答疑效率都有直接帮助。"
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
              <Button
                key={item}
                size="sm"
                variant={category === item ? "secondary" : "ghost"}
                onClick={() => setCategory(item)}
              >
                {item}
              </Button>
            ))}
          </div>

          {posts.map((post) => (
            <Card key={post.id} className="rounded-[32px] p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{post.clubCategory}</Badge>
                <Badge className="bg-secondary text-secondary-foreground">{post.role}</Badge>
                <div className="text-sm text-muted-foreground">{post.createdAt}</div>
              </div>
              <h2 className="mt-3 text-xl font-semibold">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{post.content}</p>
              <div className="mt-3 text-sm text-primary">#{post.likes} 人觉得有帮助</div>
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

        <Card className="rounded-[32px] p-6 xl:sticky xl:top-24 xl:self-start">
          <h2 className="text-xl font-semibold">我也想问</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            不接真实后端，但保留完整交互，方便面试时演示“内容供给 + 低门槛咨询入口”的产品思路。
          </p>
          <div className="mt-5 space-y-4">
            <Input value={draftTitle} onChange={(e) => setDraftTitle(e.target.value)} />
            <Textarea value={draftContent} onChange={(e) => setDraftContent(e.target.value)} />
            <Button className="w-full">
              发布提问（模拟）
              <SendHorizontal className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
}
