# 社团星图

面向高校新生的社团招新智能匹配平台 Demo，适合 AI 产品经理面试展示、作品集演示和校园产品方案汇报。

## 项目简介

社团星图聚焦“新生报名体验”这条主链路，把社团信息获取、问卷驱动推荐、可解释推荐理由、一键报名、进度追踪和互助问答整合到同一个产品中；同时补充社团管理者工作台，让作品更像真实可上线产品。

## 本地运行

环境要求：

- Node.js 18.18+ 或 20+
- npm 9+

安装依赖：

```bash
npm install
```

本地启动：

```bash
npm run dev
```

本地构建：

```bash
npm run build
```

## 静态导出说明

本项目已经适配 Next.js 静态导出，适合部署到阿里云 OSS 静态网站托管。

执行构建：

```bash
npm run build
```

构建完成后会生成：

- Next 静态构建目录：`next-oss-build`

阿里云 OSS 需要上传的目录是：

```text
next-oss-build
```

`next-oss-build` 目录内会包含：

- `index.html`：首页
- `404.html`：错误页
- 各路由对应的静态目录与 `index.html`
- `_next`：静态资源目录

## 阿里云 OSS 部署

### 1. 创建 Bucket

1. 登录阿里云 OSS 控制台
2. 创建一个新的 Bucket
3. 地域建议选择离主要面试官访问地更近的中国大陆地域
4. 读写权限建议先设置为“公共读”

### 2. 开启静态网站托管

在 Bucket 设置里开启“静态页面”或“静态网站托管”，并设置：

- Index 文档：`index.html`
- Error 文档：`404.html`

### 3. 上传静态产物

把本项目构建后生成的 `out` 目录里的全部文件上传到 OSS Bucket 根目录。

不要上传整个 `out` 文件夹本身，而是上传 `out` 里面的内容。

### 4. 访问 OSS 分配的静态网站地址

开启静态网站托管后，阿里云会给出一个默认访问地址。这个地址可以用于初步验收。

### 5. 绑定自定义域名

正式给国内面试官演示时，建议绑定你自己的域名，例如：

- `demo.xxx.com`
- `club.xxx.cn`

然后在 OSS 中完成域名绑定，并在 DNS 服务商处配置 CNAME。

## 中国大陆部署注意事项

- 如果使用中国大陆自定义域名对外正式访问，一般需要完成备案
- 如果只是临时用 OSS 默认访问地址做内部演示，通常不需要你单独处理备案
- 面向国内访问时，建议优先选择中国大陆地域的 OSS Bucket，而不是海外静态托管方案

## 演示建议

建议按下面顺序进行 2-3 分钟展示：

1. 首页：先讲产品定位、价值主张和核心能力
2. 登录页：展示产品完整性、角色结构和低阻力体验
3. 学生链路：问卷 -> 推荐结果 -> 社团详情 -> 报名
4. 报名进度页：强调信息透明化
5. 社团管理者后台：展示招新管理闭环
6. 切换身份与退出登录：体现产品完整度和演示顺滑性

## 最适合面试重点展示的页面

- 首页：产品价值表达最集中
- 登录页：最能体现产品完整性和角色设计
- 推荐结果页：最能体现 AI 产品思维与可解释推荐
- 报名进度页：最能体现解决真实痛点的能力
- 社团管理者后台：最能体现业务闭环和管理视角

## 项目结构

```text
she-tuan-xing-tu/
├─ app/
│  ├─ page.tsx
│  ├─ login/page.tsx
│  ├─ manager/page.tsx
│  └─ (student)/
│     ├─ questionnaire/page.tsx
│     ├─ recommendations/page.tsx
│     ├─ clubs/page.tsx
│     ├─ clubs/[slug]/page.tsx
│     ├─ apply/page.tsx
│     ├─ progress/page.tsx
│     └─ community/page.tsx
├─ components/
├─ lib/
│  ├─ data.ts
│  ├─ questions.ts
│  ├─ recommendation.ts
│  ├─ storage.ts
│  └─ types.ts
├─ next.config.mjs
└─ README.md
```
