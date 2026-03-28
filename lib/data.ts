import {
  ApplicationRecord,
  Club,
  CommunityPost,
  ManagerApplicant,
  ManagerClub,
  QuestionnaireAnswers
} from "@/lib/types";

export const defaultStudentProfile = {
  name: "张同学",
  studentId: "20240001",
  school: "星海大学",
  major: "数字媒体技术",
  bio: "想在大学里找到既能成长、又能结识同频朋友的社团。"
};

const makeClub = (club: Club) => club;

export const clubs: Club[] = [
  makeClub({
    id: "c1",
    slug: "innovation-lab",
    name: "创新实践社",
    category: "科技",
    tagline: "把点子做成项目，把项目做成作品",
    coverImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    tags: ["项目制", "竞赛友好", "跨专业协作"],
    intro: "围绕 AI、校园产品和创意技术开展项目共创，适合喜欢边学边做的新生。",
    positioning: "适合希望快速积累项目经历和作品的新生。",
    activityFormats: ["每周 workshop", "项目小组协作", "Demo Day 展示"],
    highlights: ["导师带新", "作品沉淀快", "竞赛资源集中"],
    pastActivities: ["校园导览小程序共创", "新生黑客松", "AI 校园工具实验"],
    requirements: ["愿意参与协作", "接受基础培训", "能持续跟进项目"],
    interviewNote: "需要简单面试，主要看兴趣方向和投入意愿。",
    weeklyCommitment: "3-5 小时",
    activityFrequency: "每周 2 次活动",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "周一到周五 18:00-21:00",
    faq: [
      { question: "没有编程基础可以报名吗？", answer: "可以，社内会安排基础训练营和分工协作。" },
      { question: "会不会太卷？", answer: "项目节奏明确，但允许新生先旁听体验，再决定投入程度。" }
    ],
    matchTraits: {
      interests: ["编程科技", "学术科研", "商业创业"],
      goals: ["技能提升", "比赛经历", "作品积累", "实习/求职加分"],
      personalities: ["执行落实", "创意创作", "团队协作"],
      majors: ["理工科", "经管类", "艺术设计类", "暂不确定 / 不限"],
      time: ["3-5 小时", "5 小时以上"],
      interview: ["接受面试和培训", "接受简单面试"]
    }
  }),
  makeClub({
    id: "c2",
    slug: "debate-union",
    name: "思辨辩论社",
    category: "学术",
    tagline: "会表达，也会思考",
    coverImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    tags: ["表达力", "模拟赛", "新生友好"],
    intro: "通过议题讨论、表达训练和友谊赛，帮助新生建立更清晰的观点与自信。",
    positioning: "适合希望提升演讲表达、逻辑分析和临场反应的同学。",
    activityFormats: ["每周例会", "模拟辩论", "表达训练"],
    highlights: ["成长路径清晰", "新生训练营", "展示机会多"],
    pastActivities: ["热点议题公开辩", "新生表达工作坊", "跨院友谊赛"],
    requirements: ["愿意开口表达", "按时参加例会"],
    interviewNote: "接受简单面试，更看重表达意愿和沟通状态。",
    weeklyCommitment: "1-3 小时",
    activityFrequency: "每周 1 次例会",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "每日 12:00-22:00",
    faq: [
      { question: "内向也可以报名吗？", answer: "完全可以，很多成员都是从不敢发言慢慢成长起来的。" },
      { question: "一定要比赛吗？", answer: "不强制，训练营和活动策划方向也很适合新生。" }
    ],
    matchTraits: {
      interests: ["演讲辩论", "学术科研", "社交联谊"],
      goals: ["技能提升", "领导力锻炼", "社交拓展"],
      personalities: ["外向表达", "组织策划", "团队协作"],
      majors: ["文史哲", "经管类", "教育类", "暂不确定 / 不限"],
      time: ["1-3 小时", "3-5 小时"],
      interview: ["接受面试和培训", "接受简单面试"]
    }
  }),
  makeClub({
    id: "c3",
    slug: "campus-media",
    name: "校园媒体中心",
    category: "媒体",
    tagline: "记录校园，也训练内容表达力",
    coverImage: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80",
    tags: ["内容运营", "采访拍摄", "作品沉淀"],
    intro: "负责校园账号运营、专题选题和活动报道，让新生在真实场景中做内容。",
    positioning: "适合对采访、排版、视频、运营感兴趣的同学。",
    activityFormats: ["选题会", "采访拍摄", "图文视频制作"],
    highlights: ["作品可沉淀", "真实账号运营", "活动资源多"],
    pastActivities: ["新生人物专题", "社团招新视频", "毕业季特别策划"],
    requirements: ["保持交付意识", "愿意参与团队协作"],
    interviewNote: "可提交作品，也可以从运营助理方向开始。",
    weeklyCommitment: "3-5 小时",
    activityFrequency: "每周选题 + 节点冲刺",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "周二、周四晚间",
    faq: [
      { question: "不会剪视频也能加入吗？", answer: "可以，采访、文案、排版和运营都欢迎新手。" },
      { question: "会很忙吗？", answer: "节庆活动前会忙一些，平时分工比较均衡。" }
    ],
    matchTraits: {
      interests: ["媒体运营", "摄影设计", "社交联谊"],
      goals: ["作品积累", "技能提升", "实习/求职加分", "社交拓展"],
      personalities: ["创意创作", "组织策划", "团队协作"],
      majors: ["艺术设计类", "文史哲", "经管类", "暂不确定 / 不限"],
      time: ["1-3 小时", "3-5 小时"],
      interview: ["接受简单面试", "接受面试和培训"]
    }
  }),
  makeClub({
    id: "c4",
    slug: "volunteer-alliance",
    name: "星火志愿联盟",
    category: "志愿",
    tagline: "把热心变成稳定的公益行动",
    coverImage: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
    tags: ["公益实践", "社区服务", "低门槛"],
    intro: "组织社区服务、迎新志愿和校园公益活动，适合想从低门槛开始参与的同学。",
    positioning: "适合希望在大学生活中保留温度与公益参与感的新生。",
    activityFormats: ["周末志愿活动", "主题公益日", "校内服务岗"],
    highlights: ["加入门槛低", "活动可选多", "记录清晰"],
    pastActivities: ["迎新志愿服务", "社区儿童陪伴", "校园义卖日"],
    requirements: ["遵守活动排班", "按要求签到"],
    interviewNote: "无需复杂面试，报名后参加说明会即可。",
    weeklyCommitment: "1-3 小时",
    activityFrequency: "周末集中开展",
    requiresInterview: false,
    newbieFriendly: true,
    contactWindow: "全天留言，24 小时内回复",
    faq: [
      { question: "必须每周都参加吗？", answer: "不强制，可以按档期灵活报名。" },
      { question: "会记录时长吗？", answer: "平台会同步你的参与和完成记录。" }
    ],
    matchTraits: {
      interests: ["志愿公益", "社交联谊"],
      goals: ["公益实践", "社交拓展", "领导力锻炼"],
      personalities: ["执行落实", "团队协作", "组织策划"],
      majors: ["教育类", "医药健康类", "文史哲", "暂不确定 / 不限"],
      time: ["1 小时以内", "1-3 小时", "3-5 小时"],
      interview: ["希望尽量低门槛加入", "接受简单面试"]
    }
  }),
  makeClub({
    id: "c5",
    slug: "photo-lab",
    name: "光影摄影社",
    category: "兴趣",
    tagline: "用镜头认识校园，也认识自己",
    coverImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
    tags: ["摄影", "后期", "校园漫游"],
    intro: "围绕外拍、后期、作品点评展开活动，氛围轻松，很适合新生破冰。",
    positioning: "适合想积累作品、记录大学生活和提升审美表达的同学。",
    activityFormats: ["主题外拍", "后期分享", "作品点评会"],
    highlights: ["氛围轻松", "手机也能参与", "作品沉淀友好"],
    pastActivities: ["秋日人像企划", "夜景训练营", "毕业季拍摄计划"],
    requirements: ["尊重拍摄规范", "愿意参与作品分享"],
    interviewNote: "无面试，填写兴趣方向后可进入新生群。",
    weeklyCommitment: "1-3 小时",
    activityFrequency: "每周 1 次主题活动",
    requiresInterview: false,
    newbieFriendly: true,
    contactWindow: "周末 10:00-18:00",
    faq: [
      { question: "没有相机可以报名吗？", answer: "可以，手机摄影组同样活跃。" },
      { question: "必须会修图吗？", answer: "不需要，社内会有新手后期分享。" }
    ],
    matchTraits: {
      interests: ["摄影设计", "媒体运营", "社交联谊"],
      goals: ["作品积累", "放松娱乐", "社交拓展"],
      personalities: ["创意创作", "团队协作", "外向表达"],
      majors: ["艺术设计类", "文史哲", "暂不确定 / 不限"],
      time: ["1 小时以内", "1-3 小时"],
      interview: ["希望尽量低门槛加入", "接受简单面试"]
    }
  }),
  makeClub({
    id: "c6",
    slug: "business-society",
    name: "青禾商业社",
    category: "学术",
    tagline: "在校园里练习真实商业思维",
    coverImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    tags: ["案例分析", "路演", "竞赛友好"],
    intro: "以案例拆解、校园活动策划和商业竞赛组队为核心，锻炼新生的策划与协作能力。",
    positioning: "适合想积累商业分析、策划和竞赛经历的同学。",
    activityFormats: ["案例讨论", "策划工作坊", "企业参访"],
    highlights: ["项目感强", "校友资源", "简历友好"],
    pastActivities: ["校园品牌焕新提案", "商业分析训练营", "创业团队参访"],
    requirements: ["能按时完成讨论准备", "愿意上台表达"],
    interviewNote: "有简单面试，会看目标感和沟通表达。",
    weeklyCommitment: "3-5 小时",
    activityFrequency: "每周 1 次主题讨论",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "工作日 20:00-22:00",
    faq: [
      { question: "非经管专业可以加入吗？", answer: "可以，社内很欢迎跨专业视角。" },
      { question: "一定要参加商赛吗？", answer: "不强制，但会优先推荐适合的新生组队。" }
    ],
    matchTraits: {
      interests: ["商业创业", "演讲辩论", "媒体运营"],
      goals: ["比赛经历", "领导力锻炼", "实习/求职加分", "技能提升"],
      personalities: ["组织策划", "外向表达", "团队协作"],
      majors: ["经管类", "理工科", "暂不确定 / 不限"],
      time: ["3-5 小时", "5 小时以上"],
      interview: ["接受面试和培训", "接受简单面试"]
    }
  }),
  makeClub({
    id: "c7",
    slug: "music-club",
    name: "拾音音乐社",
    category: "文体",
    tagline: "让热爱发声，让舞台更容易靠近",
    coverImage: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
    tags: ["乐队", "开放麦", "舞台演出"],
    intro: "覆盖声乐、器乐和演出策划，通过轻训练和舞台活动帮助新生融入校园。",
    positioning: "适合想继续保持音乐热爱，或尝试舞台表达的同学。",
    activityFormats: ["排练日", "开放麦", "主题演出"],
    highlights: ["舞台氛围强", "新生欢迎度高", "搭子文化明显"],
    pastActivities: ["迎新草坪音乐会", "期末减压开放麦", "原创之夜"],
    requirements: ["尊重排练安排", "配合集体演出"],
    interviewNote: "可接受简单试音，也支持活动运营方向加入。",
    weeklyCommitment: "1-3 小时",
    activityFrequency: "每周排练 + 学期演出",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "周三、周日晚间",
    faq: [
      { question: "不会乐器也能报名吗？", answer: "可以，活动策划和舞台运营同样欢迎。" },
      { question: "上台机会多吗？", answer: "新生学期就有开放麦和音乐会机会。" }
    ],
    matchTraits: {
      interests: ["音乐舞蹈", "社交联谊", "媒体运营"],
      goals: ["放松娱乐", "社交拓展", "作品积累"],
      personalities: ["外向表达", "创意创作", "团队协作"],
      majors: ["艺术设计类", "暂不确定 / 不限"],
      time: ["1-3 小时", "3-5 小时"],
      interview: ["接受简单面试", "希望尽量低门槛加入"]
    }
  }),
  makeClub({
    id: "c8",
    slug: "running-club",
    name: "逐风跑步社",
    category: "文体",
    tagline: "一起动起来，养成更稳定的节奏",
    coverImage: "https://images.unsplash.com/photo-1471295253337-3ceaaedca402?auto=format&fit=crop&w=1200&q=80",
    tags: ["运动打卡", "轻社交", "健康管理"],
    intro: "以夜跑、晨跑和趣味挑战为主，适合想在大学建立运动习惯的新生。",
    positioning: "适合低压力参与、喜欢结伴运动和保持规律生活的同学。",
    activityFormats: ["夜跑打卡", "周末拉练", "趣味挑战赛"],
    highlights: ["门槛低", "氛围轻松", "适合结伴"],
    pastActivities: ["校园环湖夜跑", "新生千步挑战", "公益跑活动"],
    requirements: ["按身体状况合理参与", "遵守集合规范"],
    interviewNote: "无面试，加入后可直接选择训练群。",
    weeklyCommitment: "1 小时以内",
    activityFrequency: "每周多次自由组队",
    requiresInterview: false,
    newbieFriendly: true,
    contactWindow: "全天群内响应",
    faq: [
      { question: "跑不快也可以吗？", answer: "当然可以，社内按节奏分组，重在陪伴和坚持。" },
      { question: "可以偶尔参加吗？", answer: "可以，活动比较灵活，不强制打卡。" }
    ],
    matchTraits: {
      interests: ["体育运动", "社交联谊"],
      goals: ["放松娱乐", "社交拓展", "技能提升"],
      personalities: ["执行落实", "团队协作"],
      majors: ["医药健康类", "教育类", "暂不确定 / 不限"],
      time: ["1 小时以内", "1-3 小时"],
      interview: ["希望尽量低门槛加入"]
    }
  }),
  makeClub({
    id: "c9",
    slug: "aigc-studio",
    name: "AIGC 创作工坊",
    category: "科技",
    tagline: "把 AI 工具变成你的表达力和生产力",
    coverImage: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80",
    tags: ["AI 工具", "创作实验", "作品集"],
    intro: "关注提示词设计、AI 内容创作和校园场景应用，让新生快速体验 AI 共创。",
    positioning: "适合对 AI 产品、内容创作和效率工具有兴趣的同学。",
    activityFormats: ["主题共创", "工具训练营", "校园场景挑战"],
    highlights: ["AI 产品感强", "作品输出快", "简历展示友好"],
    pastActivities: ["AI 海报挑战", "提示词工作坊", "学习搭子共创"],
    requirements: ["接受培训", "愿意输出作品或原型"],
    interviewNote: "需要简单面试，判断投入方向与协作意愿。",
    weeklyCommitment: "3-5 小时",
    activityFrequency: "每周 1 次 workshop",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "工作日晚间",
    faq: [
      { question: "需要会编程吗？", answer: "不一定，产品策划、内容和视觉方向也很重要。" },
      { question: "会不会只学工具？", answer: "不会，我们强调把工具用到真实校园场景里。" }
    ],
    matchTraits: {
      interests: ["编程科技", "摄影设计", "媒体运营", "商业创业"],
      goals: ["作品积累", "技能提升", "实习/求职加分"],
      personalities: ["创意创作", "执行落实", "团队协作"],
      majors: ["理工科", "艺术设计类", "经管类", "暂不确定 / 不限"],
      time: ["3-5 小时", "5 小时以上"],
      interview: ["接受面试和培训", "接受简单面试"]
    }
  }),
  makeClub({
    id: "c10",
    slug: "psychology-club",
    name: "心晴成长社",
    category: "兴趣",
    tagline: "在轻松交流里，更好地认识自己",
    coverImage: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
    tags: ["陪伴互助", "成长话题", "轻活动"],
    intro: "围绕情绪管理、校园适应和互助活动，营造安全、轻松、可持续的交流空间。",
    positioning: "适合想寻找陪伴感和低压力社交的新生。",
    activityFormats: ["主题沙龙", "桌游破冰", "成长工作坊"],
    highlights: ["氛围安全", "门槛低", "特别适合新生适应期"],
    pastActivities: ["宿舍关系工作坊", "新生减压夜话", "MBTI 主题局"],
    requirements: ["尊重他人表达", "遵守活动保密规则"],
    interviewNote: "无正式面试，报名后参加说明会即可。",
    weeklyCommitment: "1 小时以内",
    activityFrequency: "双周主题活动",
    requiresInterview: false,
    newbieFriendly: true,
    contactWindow: "每日 18:00-22:00",
    faq: [
      { question: "会很严肃吗？", answer: "不会，大多数活动是轻松讨论和陪伴型互动。" },
      { question: "社恐适合吗？", answer: "很适合，活动保留低压力参与方式。" }
    ],
    matchTraits: {
      interests: ["社交联谊", "志愿公益"],
      goals: ["社交拓展", "放松娱乐", "领导力锻炼"],
      personalities: ["团队协作", "执行落实", "外向表达"],
      majors: ["教育类", "医药健康类", "暂不确定 / 不限"],
      time: ["1 小时以内", "1-3 小时"],
      interview: ["希望尽量低门槛加入"]
    }
  }),
  makeClub({
    id: "c11",
    slug: "robot-club",
    name: "机器人与智造社",
    category: "科技",
    tagline: "从零开始，做出会动的作品",
    coverImage: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
    tags: ["硬件", "工程实践", "比赛"],
    intro: "面向喜欢机械、硬件和工程实践的同学，采用学长带队 + 项目训练机制。",
    positioning: "适合愿意投入较多时间，追求作品和竞赛成果的同学。",
    activityFormats: ["实验室训练", "结构组装", "赛题讨论"],
    highlights: ["成长路径明确", "项目沉浸度高", "竞赛体系成熟"],
    pastActivities: ["校赛机器人挑战", "焊接体验营", "智造开放日"],
    requirements: ["接受培训", "有相对稳定的时间投入"],
    interviewNote: "需要面试和培训，适合有明确兴趣和投入计划的同学。",
    weeklyCommitment: "5 小时以上",
    activityFrequency: "每周固定训练",
    requiresInterview: true,
    newbieFriendly: false,
    contactWindow: "实验室开放时段 18:30-22:00",
    faq: [
      { question: "零基础可以吗？", answer: "可以，但建议确认自己愿意投入较多时间完成训练。" },
      { question: "女生适合吗？", answer: "非常欢迎，社内一直在做更友好的分工和协作。" }
    ],
    matchTraits: {
      interests: ["编程科技", "学术科研"],
      goals: ["比赛经历", "技能提升", "实习/求职加分"],
      personalities: ["执行落实", "深度研究", "团队协作"],
      majors: ["理工科"],
      time: ["5 小时以上", "3-5 小时"],
      interview: ["接受面试和培训"]
    }
  }),
  makeClub({
    id: "c12",
    slug: "design-club",
    name: "青屿设计社",
    category: "媒体",
    tagline: "把创意变成看得见的校园表达",
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
    tags: ["视觉设计", "品牌感", "作品集"],
    intro: "聚焦海报、活动视觉和校园品牌设计，让新生快速进入真实设计协作场景。",
    positioning: "适合重视作品积累和视觉表达的同学。",
    activityFormats: ["设计共评", "视觉共创", "作品展示"],
    highlights: ["作品沉淀快", "项目真实", "跨社团合作多"],
    pastActivities: ["迎新主视觉 KV", "社团节海报", "校园文创共创"],
    requirements: ["能按节点交付", "愿意接受反馈迭代"],
    interviewNote: "建议带 1-2 个作品，零基础也可从执行设计方向进入。",
    weeklyCommitment: "3-5 小时",
    activityFrequency: "每周 1 次共评",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "工作日 19:00-22:00",
    faq: [
      { question: "不会很多软件可以吗？", answer: "可以，社内会安排基础软件训练和模板支持。" },
      { question: "有作品集帮助吗？", answer: "有，社内项目会形成可展示的作品沉淀。" }
    ],
    matchTraits: {
      interests: ["摄影设计", "媒体运营", "音乐舞蹈"],
      goals: ["作品积累", "技能提升", "实习/求职加分"],
      personalities: ["创意创作", "执行落实", "团队协作"],
      majors: ["艺术设计类", "文史哲", "暂不确定 / 不限"],
      time: ["1-3 小时", "3-5 小时"],
      interview: ["接受简单面试", "接受面试和培训"]
    }
  })
];

export const defaultAnswers: QuestionnaireAnswers = {
  interests: ["编程科技", "摄影设计", "媒体运营"],
  goals: ["技能提升", "作品积累", "实习/求职加分"],
  weeklyTime: "3-5 小时",
  interviewPreference: "接受简单面试",
  major: "暂不确定 / 不限",
  personalities: ["创意创作", "团队协作"]
};

export const communityPosts: CommunityPost[] = [
  {
    id: "p1",
    clubCategory: "综合",
    title: "新生第一次报社团，建议一口气报几个？",
    author: "林同学",
    role: "新生",
    likes: 56,
    createdAt: "今天 14:20",
    content: "担心报少了错过机会，报多了又跟不过来，大家一般怎么选？",
    replies: [
      { author: "周学姐", role: "学长学姐", content: "建议先锁定 2-3 个最想试的，再看时间安排，不要一上来报太多。" },
      { author: "摄影社负责人", role: "社团负责人", content: "如果是体验型社团，可以先参加说明会再决定是否正式报名。" }
    ]
  },
  {
    id: "p2",
    clubCategory: "科技",
    title: "AIGC 工坊适合完全没基础的新生吗？",
    author: "陈同学",
    role: "新生",
    likes: 41,
    createdAt: "今天 11:05",
    content: "只用过一点 AI 作图工具，没有项目经历，会不会跟不上？",
    replies: [
      { author: "AIGC 工坊负责人", role: "社团负责人", content: "可以，从内容策划和提示词训练开始就能参与，我们会分层安排任务。" }
    ]
  },
  {
    id: "p3",
    clubCategory: "志愿",
    title: "志愿类社团会不会很占时间？",
    author: "黄同学",
    role: "新生",
    likes: 29,
    createdAt: "昨天 20:14",
    content: "我想做公益，但也怕影响课程和其他安排。",
    replies: [
      { author: "赵学长", role: "学长学姐", content: "很多活动是档期制的，不会每周都强制参加，反而比较灵活。" }
    ]
  }
];

export const initialApplications: ApplicationRecord[] = [
  {
    id: "a1",
    clubId: "c9",
    clubName: "AIGC 创作工坊",
    status: "面试通知",
    submittedAt: "2026-03-23 19:20",
    interviewAt: "2026-03-29 18:30",
    notes: ["报名信息已提交", "请准备一个你最感兴趣的 AI 应用案例"]
  },
  {
    id: "a2",
    clubId: "c5",
    clubName: "光影摄影社",
    status: "待审核",
    submittedAt: "2026-03-24 20:10",
    notes: ["社团正在查看你的兴趣方向与作品意向"]
  }
];

export const managerDefaultUser = {
  name: "张同学",
  studentId: "20240001"
};

export const managerClubs: ManagerClub[] = [
  { id: "m1", clubId: "c5", managerTitle: "摄影社管理员" },
  { id: "m2", clubId: "c2", managerTitle: "辩论社管理员" }
];

export const managerApplicants: ManagerApplicant[] = [
  {
    id: "ma1",
    clubId: "c5",
    name: "李同学",
    studentId: "20240113",
    major: "艺术设计类",
    interests: ["摄影设计", "媒体运营"],
    submittedAt: "今天 09:20",
    status: "待审核",
    note: "提交了 3 张手机摄影作品。",
    profileSummary: "偏好轻松创作型社团，希望积累作品，也想认识一起外拍的同学。"
  },
  {
    id: "ma2",
    clubId: "c5",
    name: "王同学",
    studentId: "20240148",
    major: "理工科",
    interests: ["摄影设计", "社交联谊"],
    submittedAt: "今天 10:35",
    status: "待面试",
    note: "希望从后期修图方向入门。",
    profileSummary: "有一定拍摄基础，时间稳定，希望参加作品点评和校园企划。"
  },
  {
    id: "ma3",
    clubId: "c5",
    name: "周同学",
    studentId: "20240206",
    major: "文史哲",
    interests: ["摄影设计", "志愿公益"],
    submittedAt: "昨天 18:15",
    status: "已录取",
    note: "报名表达清晰，参与意愿高。",
    profileSummary: "更偏纪实和校园记录，希望参与长期主题拍摄。"
  },
  {
    id: "ma4",
    clubId: "c5",
    name: "许同学",
    studentId: "20240254",
    major: "经管类",
    interests: ["摄影设计", "商业创业"],
    submittedAt: "昨天 14:05",
    status: "未录取",
    note: "时间冲突较多，建议关注低频活动。",
    profileSummary: "对拍摄感兴趣，但本学期时间安排偏紧。"
  },
  {
    id: "ma5",
    clubId: "c2",
    name: "陈同学",
    studentId: "20240087",
    major: "文史哲",
    interests: ["演讲辩论", "学术科研"],
    submittedAt: "今天 11:40",
    status: "待审核",
    note: "有高中主持经历。",
    profileSummary: "目标明确，希望提升逻辑表达与临场反应。"
  },
  {
    id: "ma6",
    clubId: "c2",
    name: "林同学",
    studentId: "20240176",
    major: "教育类",
    interests: ["演讲辩论", "社交联谊"],
    submittedAt: "今天 08:45",
    status: "待面试",
    note: "愿意参与新生训练营。",
    profileSummary: "偏外向表达型，希望通过固定训练提升台上自信。"
  },
  {
    id: "ma7",
    clubId: "c2",
    name: "孙同学",
    studentId: "20240231",
    major: "经管类",
    interests: ["演讲辩论", "商业创业"],
    submittedAt: "昨天 21:10",
    status: "已录取",
    note: "表达意愿强，训练计划清晰。",
    profileSummary: "适合比赛和主持方向，具备较强的输出意愿。"
  }
];
