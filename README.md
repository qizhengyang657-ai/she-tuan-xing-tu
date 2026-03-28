# 社团星图

面向高校新生的社团招新智能匹配平台 Demo，适合 AI 产品经理面试展示。

## 项目亮点

- 新生主链路完整：首页 -> 问卷测评 -> 智能推荐 -> 社团详情 -> 一键报名 -> 进度追踪
- 推荐逻辑可解释：使用前端规则引擎按兴趣、目标、时间、门槛偏好、专业、性格 6 个维度进行加权匹配
- 信息结构完整：补充社团端简化后台、校方端数据看板，方便展示产品闭环
- 本地可演示：基于 mock data + localStorage，无需真实后端

## 技术栈

- Next.js 14（App Router）
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui 风格组件
- Framer Motion

## 快速开始

要求：

- Node.js 18.18+ 或 20+
- npm 9+

安装依赖并启动：

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

## 最简部署步骤

1. 在本机进入项目目录后运行 `npm install`
2. 运行 `npm run build` 确认构建通过
3. 把项目推到你的 GitHub 仓库
4. 在 Vercel 导入该仓库并点击 `Deploy`
5. 等待构建完成后复制生成的公开链接

需要你手动完成的步骤：

- 第 3 步：把项目推到你自己的 GitHub
- 第 4 步：在你自己的 Vercel 账号里导入并部署

## 项目结构

```text
she-tuan-xing-tu/
├─ app/
│  ├─ page.tsx                     # 首页 Landing Page
│  ├─ (student)/
│  │  ├─ questionnaire/page.tsx    # 新生问卷
│  │  ├─ recommendations/page.tsx  # 推荐结果
│  │  ├─ clubs/page.tsx            # 社团列表
│  │  ├─ clubs/[slug]/page.tsx     # 社团详情
│  │  ├─ apply/page.tsx            # 报名页
│  │  ├─ progress/page.tsx         # 报名进度
│  │  └─ community/page.tsx        # 留言问答
│  ├─ org-demo/page.tsx            # 社团端简化后台
│  └─ admin-demo/page.tsx          # 校方端简化后台
├─ components/
│  ├─ app-shell.tsx
│  ├─ club-card.tsx
│  ├─ page-hero.tsx
│  ├─ section-title.tsx
│  └─ ui/
├─ lib/
│  ├─ data.ts                      # mock 数据
│  ├─ questions.ts                 # 问卷选项
│  ├─ recommendation.ts            # 推荐规则引擎
│  ├─ storage.ts                   # localStorage 封装
│  └─ types.ts
└─ README.md
```

## 推荐逻辑说明

推荐页使用规则引擎而非黑盒模型，便于在面试中解释产品设计：

- 兴趣方向：28%
- 想获得什么：22%
- 每周可投入时间：16%
- 是否接受面试/培训：12%
- 专业背景：8%
- 性格偏好：14%

实现方式：

- 多选项使用交集比例计算匹配分
- 单选项判断是否命中目标社团的适配范围
- 最终对 12 个社团排序，取 Top 5 展示
- 每个推荐结果同时返回自然语言推荐理由与维度拆分

## 当前环境说明

当前 Codex 环境里我已经完成依赖安装并通过了 `next build`。但因为这里没有可直接复用的 Vercel 登录态或令牌，CLI 在发布阶段会停在交互式登录，所以我无法代替你生成最终公开链接。

## 适合面试展示的原因

- 首页第一屏即说明产品价值、目标用户和核心能力
- 推荐页能展示 AI 产品经理最关键的“推荐逻辑 + 可解释性”
- 报名与进度页直接对应真实痛点，体现从洞察到方案落地的完整产品思考
- 社团端与校方端补全了业务闭环，让作品不只是“好看的学生端页面”
