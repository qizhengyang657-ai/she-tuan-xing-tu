import { ApplicationRecord, Club, CommunityPost, QuestionnaireAnswers } from "@/lib/types";

export const defaultStudentProfile = {
  name: "林知夏",
  studentId: "2026A1024",
  school: "星海大学",
  major: "数字媒体技术",
  bio: "想在大学里找到既能成长又能认识同频朋友的社团。"
};

export const clubs: Club[] = [
  {
    id: "c1",
    slug: "innovation-lab",
    name: "创新实践社",
    category: "科技",
    tagline: "把点子做成作品，把作品带去比赛",
    coverImage: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80",
    tags: ["项目制", "竞赛友好", "跨专业协作"],
    intro: "面向喜欢动手做项目的新生，围绕 AI、硬件、校园创新场景做小组共创。",
    positioning: "适合希望把课堂知识转成作品和比赛经历的同学。",
    activityFormats: ["每周主题 workshop", "项目小组共创", "校内路演"],
    highlights: ["配导师带新", "比赛资源集中", "作品集友好"],
    pastActivities: ["校园导航小程序共创周", "新生黑客松", "智能宿舍创意赛"],
    requirements: ["愿意参与项目分工", "接受基础培训", "有持续跟进意愿"],
    interviewNote: "需简单面试，主要看兴趣和投入意愿。",
    weeklyCommitment: "3-5 小时",
    activityFrequency: "每周 2 次活动 / 不定期项目冲刺",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "周一到周五 18:00-21:00",
    faq: [
      { question: "没有技术基础可以报名吗？", answer: "可以，社内会先安排基础训练营，再进入项目组。" },
      { question: "会不会很卷？", answer: "项目节奏明确，但允许新生先旁听 2 周再决定是否深度参与。" }
    ],
    matchTraits: {
      interests: ["编程科技", "学术科研", "商业创业"],
      goals: ["技能提升", "比赛经历", "作品积累", "实习/求职加分"],
      personalities: ["执行落实", "创意创作", "团队协作"],
      majors: ["理工科", "经管类", "艺术设计类", "暂不确定 / 不限"],
      time: ["3-5 小时", "5 小时以上"],
      interview: ["接受面试和培训", "接受简单面试"]
    }
  },
  {
    id: "c2",
    slug: "debate-union",
    name: "思辨辩论社",
    category: "学术",
    tagline: "会表达，更会思考",
    coverImage: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    tags: ["表达力", "模拟赛", "新人友好"],
    intro: "通过议题讨论、校际友谊赛和表达训练，帮助新生建立自信输出能力。",
    positioning: "适合希望提升演讲、逻辑和临场应对能力的同学。",
    activityFormats: ["每周例会", "模拟辩论", "观点快闪练习"],
    highlights: ["新生训练营", "上台机会多", "成长反馈清晰"],
    pastActivities: ["校园热点公开辩", "新生表达训练周", "跨院系友谊赛"],
    requirements: ["愿意开口表达", "按时参加例会"],
    interviewNote: "接受简单面试，侧重表达意愿和沟通状态。",
    weeklyCommitment: "1-3 小时",
    activityFrequency: "每周 1 次例会 + 月度赛",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "每日 12:00-22:00",
    faq: [
      { question: "内向可以报名吗？", answer: "完全可以，很多社员都是从不敢发言慢慢练出来的。" },
      { question: "一定要比赛吗？", answer: "不强制，训练营和主持组也很适合不打比赛的新生。" }
    ],
    matchTraits: {
      interests: ["演讲辩论", "学术科研", "社交联谊"],
      goals: ["技能提升", "领导力锻炼", "社交拓展"],
      personalities: ["外向表达", "组织策划", "团队协作"],
      majors: ["文史哲", "经管类", "教育类", "暂不确定 / 不限"],
      time: ["1-3 小时", "3-5 小时"],
      interview: ["接受面试和培训", "接受简单面试"]
    }
  },
  {
    id: "c3",
    slug: "campus-media",
    name: "星海校园媒体中心",
    category: "媒体",
    tagline: "记录校园，也训练内容表达力",
    coverImage: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80",
    tags: ["内容运营", "新媒体", "采访拍摄"],
    intro: "聚合公众号、视频号、播客和校园专题报道，为社团和学校活动提供内容支持。",
    positioning: "适合对内容策划、采访、排版和运营有兴趣的同学。",
    activityFormats: ["选题会", "采访拍摄", "图文视频制作"],
    highlights: ["真实运营账号", "作品可沉淀", "采访资源多"],
    pastActivities: ["新生季人物专访", "社团招新专题视频", "毕业季特刊"],
    requirements: ["保持交稿意识", "参与协作排期"],
    interviewNote: "需简单面试或提交过往作品，零基础也可从运营助理开始。",
    weeklyCommitment: "3-5 小时",
    activityFrequency: "每周选题 + 节点冲刺",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "周二、周四 19:00-22:00",
    faq: [
      { question: "必须会剪视频吗？", answer: "不必须，采写、策划、排版、运营都可以作为入门方向。" },
      { question: "可以只做图文吗？", answer: "可以，社内会按照方向分组。" }
    ],
    matchTraits: {
      interests: ["媒体运营", "摄影设计", "社交联谊"],
      goals: ["作品积累", "技能提升", "实习/求职加分", "社交拓展"],
      personalities: ["创意创作", "组织策划", "团队协作"],
      majors: ["艺术设计类", "文史哲", "经管类", "暂不确定 / 不限"],
      time: ["1-3 小时", "3-5 小时"],
      interview: ["接受简单面试", "接受面试和培训"]
    }
  },
  {
    id: "c4",
    slug: "volunteer-alliance",
    name: "星火志愿联盟",
    category: "志愿",
    tagline: "把热心变成稳定的公益行动",
    coverImage: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80",
    tags: ["公益实践", "社区服务", "灵活参与"],
    intro: "组织社区支教、校园引导、公益义卖等活动，为新生提供低门槛参与公益的平台。",
    positioning: "适合希望在大学生活中保留温度和长期公益实践的同学。",
    activityFormats: ["周末志愿活动", "主题公益日", "校内服务岗"],
    highlights: ["低门槛加入", "活动选择多", "时长记录清晰"],
    pastActivities: ["迎新志愿服务", "社区儿童陪伴计划", "流浪动物义卖日"],
    requirements: ["遵守活动排班", "按要求签到"],
    interviewNote: "无需复杂面试，报名后参加说明会即可。",
    weeklyCommitment: "1-3 小时",
    activityFrequency: "每周末 / 节点集中",
    requiresInterview: false,
    newbieFriendly: true,
    contactWindow: "全天留言，负责人 24 小时内回复",
    faq: [
      { question: "必须固定每周参加吗？", answer: "不是，可按活动档期灵活报名。" },
      { question: "公益时长怎么记录？", answer: "平台会同步你的参与记录和完成情况。" }
    ],
    matchTraits: {
      interests: ["志愿公益", "社交联谊"],
      goals: ["公益实践", "社交拓展", "领导力锻炼"],
      personalities: ["执行落实", "团队协作", "组织策划"],
      majors: ["教育类", "医药健康类", "文史哲", "暂不确定 / 不限"],
      time: ["1 小时以内", "1-3 小时", "3-5 小时"],
      interview: ["希望尽量低门槛加入", "接受简单面试"]
    }
  },
  {
    id: "c5",
    slug: "photo-lab",
    name: "光影摄影社",
    category: "兴趣",
    tagline: "用镜头认识校园，也认识自己",
    coverImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
    tags: ["摄影", "后期", "城市漫游"],
    intro: "围绕摄影采风、人物拍摄和基础后期展开活动，强调作品表达与轻社交氛围。",
    positioning: "适合想积累作品、记录校园生活和提升审美表达的同学。",
    activityFormats: ["主题外拍", "后期分享", "作品点评会"],
    highlights: ["出片氛围好", "设备共享", "适合新生破冰"],
    pastActivities: ["秋日校园人像企划", "夜景练习营", "毕业照共创计划"],
    requirements: ["愿意参与作品分享", "尊重拍摄规范"],
    interviewNote: "无面试，填写兴趣方向后即可进新生群。",
    weeklyCommitment: "1-3 小时",
    activityFrequency: "每周 1 次主题活动",
    requiresInterview: false,
    newbieFriendly: true,
    contactWindow: "周末 10:00-18:00",
    faq: [
      { question: "没有相机可以吗？", answer: "可以，手机摄影组同样活跃。" },
      { question: "一定要会修图吗？", answer: "不需要，社内有新手后期分享。" }
    ],
    matchTraits: {
      interests: ["摄影设计", "媒体运营", "社交联谊"],
      goals: ["作品积累", "放松娱乐", "社交拓展"],
      personalities: ["创意创作", "团队协作", "外向表达"],
      majors: ["艺术设计类", "文史哲", "暂不确定 / 不限"],
      time: ["1 小时以内", "1-3 小时"],
      interview: ["希望尽量低门槛加入", "接受简单面试"]
    }
  },
  {
    id: "c6",
    slug: "business-society",
    name: "青禾商业社",
    category: "学术",
    tagline: "在校园里练习真实商业思维",
    coverImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    tags: ["案例分析", "商业策划", "路演"],
    intro: "以品牌案例拆解、校园活动策划、商业比赛组队为核心，锻炼新生商业感与协作能力。",
    positioning: "适合想积累商业分析、策划和竞赛经历的同学。",
    activityFormats: ["案例讨论", "策划工作坊", "企业参访"],
    highlights: ["项目感强", "校友资源", "简历友好"],
    pastActivities: ["校园品牌焕新提案赛", "商业分析新生营", "创业团队参访"],
    requirements: ["能按时完成讨论准备", "愿意上台表达"],
    interviewNote: "有简单面试，会看你的目标感和沟通表达。",
    weeklyCommitment: "3-5 小时",
    activityFrequency: "每周 1 次主题讨论 + 项目制活动",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "工作日 20:00-22:00",
    faq: [
      { question: "非经管专业能加入吗？", answer: "可以，社内很欢迎跨专业视角。" },
      { question: "一定要参加商赛吗？", answer: "不强制，但会优先推荐合适队伍给新生。" }
    ],
    matchTraits: {
      interests: ["商业创业", "演讲辩论", "媒体运营"],
      goals: ["比赛经历", "领导力锻炼", "实习/求职加分", "技能提升"],
      personalities: ["组织策划", "外向表达", "团队协作"],
      majors: ["经管类", "理工科", "暂不确定 / 不限"],
      time: ["3-5 小时", "5 小时以上"],
      interview: ["接受面试和培训", "接受简单面试"]
    }
  },
  {
    id: "c7",
    slug: "music-club",
    name: "拾音音乐社",
    category: "文体",
    tagline: "让热爱发声，让舞台更容易靠近",
    coverImage: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80",
    tags: ["乐队", "livehouse", "舞台演出"],
    intro: "覆盖声乐、器乐、编曲和舞台演出，以轻训练和高参与感陪伴新生融入校园。",
    positioning: "适合想在大学继续保持音乐热爱，或尝试舞台表达的同学。",
    activityFormats: ["排练日", "开放麦", "主题演出"],
    highlights: ["舞台氛围强", "跨专业合作多", "新生欢迎度高"],
    pastActivities: ["迎新草坪音乐会", "期末减压开放麦", "校园原创之夜"],
    requirements: ["尊重排练安排", "配合集体演出"],
    interviewNote: "可接受简单试音，也支持纯运营方向加入。",
    weeklyCommitment: "1-3 小时",
    activityFrequency: "每周排练 + 学期演出",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "周三、周日晚上",
    faq: [
      { question: "不会乐器能进吗？", answer: "可以，活动策划、舞台运营、主持也很欢迎。" },
      { question: "演出机会多吗？", answer: "新生学期就有开放麦和草坪音乐会机会。" }
    ],
    matchTraits: {
      interests: ["音乐舞蹈", "社交联谊", "媒体运营"],
      goals: ["放松娱乐", "社交拓展", "作品积累"],
      personalities: ["外向表达", "创意创作", "团队协作"],
      majors: ["艺术设计类", "暂不确定 / 不限"],
      time: ["1-3 小时", "3-5 小时"],
      interview: ["接受简单面试", "希望尽量低门槛加入"]
    }
  },
  {
    id: "c8",
    slug: "running-club",
    name: "逐风跑步社",
    category: "文体",
    tagline: "一起动起来，认识更稳定的自己",
    coverImage: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=1200&q=80",
    tags: ["运动打卡", "轻社交", "健康管理"],
    intro: "以夜跑、晨跑、趣味挑战赛为主，为想保持运动习惯的新生提供稳定陪伴。",
    positioning: "适合希望低压力参与、建立规律生活节奏的同学。",
    activityFormats: ["夜跑打卡", "周末拉练", "趣味挑战"],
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
      { question: "可以偶尔参加吗？", answer: "可以，社内活动灵活，不强制签到。" }
    ],
    matchTraits: {
      interests: ["体育运动", "社交联谊"],
      goals: ["放松娱乐", "社交拓展", "技能提升"],
      personalities: ["执行落实", "团队协作"],
      majors: ["医药健康类", "教育类", "暂不确定 / 不限"],
      time: ["1 小时以内", "1-3 小时"],
      interview: ["希望尽量低门槛加入"]
    }
  },
  {
    id: "c9",
    slug: "aigc-studio",
    name: "AIGC 创作工坊",
    category: "科技",
    tagline: "把 AI 工具变成你的表达与生产力",
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    tags: ["AI 工具", "创作实验", "作品集"],
    intro: "关注提示词设计、AI 图像/视频应用和校园场景创新，让新生快速体验 AI 共创。",
    positioning: "适合对 AI 产品、内容创作和效率工具有兴趣的同学。",
    activityFormats: ["主题共创", "工具训练营", "校园场景挑战"],
    highlights: ["AI 产品感强", "作品输出快", "适合面试简历展示"],
    pastActivities: ["AI 校园海报挑战", "提示词工作坊", "智能学习搭子共创"],
    requirements: ["接受培训", "愿意输出 demo 或作品"],
    interviewNote: "需简单面试，判断投入方向与协作意愿。",
    weeklyCommitment: "3-5 小时",
    activityFrequency: "每周 1 次 workshop + 项目实践",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "工作日晚上",
    faq: [
      { question: "需要会编程吗？", answer: "不一定，产品策划、内容创作和视觉方向也很重要。" },
      { question: "会不会只学工具？", answer: "不会，我们强调把工具用进真实校园场景。" }
    ],
    matchTraits: {
      interests: ["编程科技", "摄影设计", "媒体运营", "商业创业"],
      goals: ["作品积累", "技能提升", "实习/求职加分"],
      personalities: ["创意创作", "执行落实", "团队协作"],
      majors: ["理工科", "艺术设计类", "经管类", "暂不确定 / 不限"],
      time: ["3-5 小时", "5 小时以上"],
      interview: ["接受面试和培训", "接受简单面试"]
    }
  },
  {
    id: "c10",
    slug: "psychology-club",
    name: "心晴心理成长社",
    category: "兴趣",
    tagline: "在交流和陪伴里，更好地认识自己",
    coverImage: "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?auto=format&fit=crop&w=1200&q=80",
    tags: ["成长议题", "陪伴互助", "轻活动"],
    intro: "围绕情绪管理、校园适应和互助活动，营造安全、轻松、可信赖的新生交流空间。",
    positioning: "适合在大学初期想找陪伴感、希望低压力社交的同学。",
    activityFormats: ["主题沙龙", "桌游破冰", "成长工作坊"],
    highlights: ["咨询门槛低", "氛围安全", "特别适合新生适应期"],
    pastActivities: ["宿舍关系工作坊", "新生情绪减压夜", "MBTI 主题局"],
    requirements: ["尊重他人表达", "遵守活动保密约定"],
    interviewNote: "无正式面试，报名后参加说明会即可。",
    weeklyCommitment: "1 小时以内",
    activityFrequency: "双周主题活动",
    requiresInterview: false,
    newbieFriendly: true,
    contactWindow: "每日 18:00-22:00",
    faq: [
      { question: "会很严肃吗？", answer: "不会，很多活动是轻松讨论和陪伴型互动。" },
      { question: "适合社恐吗？", answer: "很适合，活动会保留低压参与方式。" }
    ],
    matchTraits: {
      interests: ["社交联谊", "志愿公益"],
      goals: ["社交拓展", "放松娱乐", "领导力锻炼"],
      personalities: ["团队协作", "执行落实", "外向表达"],
      majors: ["教育类", "医药健康类", "暂不确定 / 不限"],
      time: ["1 小时以内", "1-3 小时"],
      interview: ["希望尽量低门槛加入"]
    }
  },
  {
    id: "c11",
    slug: "robot-club",
    name: "机器人与智造社",
    category: "科技",
    tagline: "从零开始，做出会动的作品",
    coverImage: "https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?auto=format&fit=crop&w=1200&q=80",
    tags: ["硬件", "工程实践", "比赛"],
    intro: "面向喜欢硬件、机械、控制和工程实践的同学，采用师兄带队 + 项目训练机制。",
    positioning: "适合愿意投入时间、追求作品和比赛成就感的同学。",
    activityFormats: ["实验室训练", "结构组装", "赛题讨论"],
    highlights: ["项目沉浸度高", "比赛体系成熟", "成长路径明确"],
    pastActivities: ["校赛机器人挑战", "新生焊接体验营", "智造开放日"],
    requirements: ["接受培训", "有较稳定时间投入"],
    interviewNote: "需要面试和培训，适合有明确兴趣和投入计划的同学。",
    weeklyCommitment: "5 小时以上",
    activityFrequency: "每周固定训练 + 赛前冲刺",
    requiresInterview: true,
    newbieFriendly: false,
    contactWindow: "实验室开放时段 18:30-22:00",
    faq: [
      { question: "零基础可以吗？", answer: "可以，但建议确认自己愿意投入较多时间完成训练。" },
      { question: "女生适合吗？", answer: "非常欢迎，社内一直在做多元分工和友好协作。" }
    ],
    matchTraits: {
      interests: ["编程科技", "学术科研"],
      goals: ["比赛经历", "技能提升", "实习/求职加分"],
      personalities: ["执行落实", "深度研究", "团队协作"],
      majors: ["理工科"],
      time: ["5 小时以上", "3-5 小时"],
      interview: ["接受面试和培训"]
    }
  },
  {
    id: "c12",
    slug: "design-club",
    name: "青岚设计社",
    category: "媒体",
    tagline: "把创意变成看得见的校园表达",
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
    tags: ["视觉设计", "品牌感", "作品集"],
    intro: "聚焦海报、IP、活动视觉和校园品牌设计，让新生快速进入真实设计协作场景。",
    positioning: "适合重视作品积累和视觉表达的同学。",
    activityFormats: ["设计共评", "活动视觉共创", "作品展映"],
    highlights: ["作品沉淀快", "项目真实", "跨社团合作多"],
    pastActivities: ["迎新视觉主 KV", "社团节主视觉", "校园文创共创"],
    requirements: ["能按节点交付", "愿意接受反馈迭代"],
    interviewNote: "建议带 1-2 个作品，零基础可从执行设计方向进入。",
    weeklyCommitment: "3-5 小时",
    activityFrequency: "每周 1 次共评 + 项目排期",
    requiresInterview: true,
    newbieFriendly: true,
    contactWindow: "工作日 19:00-22:00",
    faq: [
      { question: "不会用很多软件可以吗？", answer: "可以，社内会安排基础软件训练和模板支持。" },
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
  }
];

export const defaultAnswers: QuestionnaireAnswers = {
  interests: ["编程科技", "摄影设计", "媒体运营"],
  goals: ["技能提升", "作品积累", "实习/求职加分"],
  weeklyTime: "3-5 小时",
  interviewPreference: "接受简单面试",
  major: "艺术设计类",
  personalities: ["创意创作", "团队协作", "执行落实"]
};

export const communityPosts: CommunityPost[] = [
  {
    id: "p1",
    clubCategory: "综合",
    title: "新生一开始应该报几个社团比较合适？",
    author: "林同学",
    role: "新生",
    likes: 86,
    createdAt: "2 小时前",
    content: "担心自己一上来报太多顾不过来，也怕错过真正适合的社团，大家一般会怎么安排？",
    replies: [
      { author: "学姐Mia", role: "学长学姐", content: "建议先锁定 1 个重点成长型 + 1 个轻松兴趣型，留出适应大学节奏的空间。" },
      { author: "星图助手", role: "社团负责人", content: "你可以先做测评，优先看匹配度高且时间投入适中的社团。" }
    ]
  },
  {
    id: "p2",
    clubCategory: "科技",
    title: "零基础想进 AI 或科技类社团，会不会跟不上？",
    author: "陈同学",
    role: "新生",
    likes: 72,
    createdAt: "今天",
    content: "我对 AI 很感兴趣，但没有项目经历，怕面试就被刷掉。",
    replies: [
      { author: "AIGC 工坊负责人", role: "社团负责人", content: "看重的是学习意愿和协作状态，不会只按基础筛人。" },
      { author: "创新实践社学长", role: "学长学姐", content: "很多社团会设训练营，新生阶段更重要的是愿意持续投入。" }
    ]
  },
  {
    id: "p3",
    clubCategory: "文体",
    title: "音乐社和摄影社都想去，时间会冲突吗？",
    author: "周同学",
    role: "新生",
    likes: 48,
    createdAt: "昨天",
    content: "我想保留兴趣爱好，但也怕活动都在晚上撞一起。",
    replies: [
      { author: "拾音音乐社", role: "社团负责人", content: "迎新月活动多，后续会稳定到每周固定档期，能提前看到排期。" },
      { author: "光影摄影社", role: "社团负责人", content: "我们活动更多是周末或主题外拍，和排练通常不会完全重叠。" }
    ]
  },
  {
    id: "p4",
    clubCategory: "志愿",
    title: "志愿活动的时长和证明会统一记录吗？",
    author: "赵同学",
    role: "新生",
    likes: 31,
    createdAt: "3 天前",
    content: "之前高中做志愿比较麻烦，大学如果统一记录就太方便了。",
    replies: [
      { author: "星火志愿联盟", role: "社团负责人", content: "在平台报名并签到后，会自动沉淀你的活动参与记录和通知。" }
    ]
  }
];

export const initialApplications: ApplicationRecord[] = [
  {
    id: "a1",
    clubId: "c3",
    clubName: "星海校园媒体中心",
    status: "面试通知",
    submittedAt: "2026-09-03 14:20",
    interviewAt: "2026-09-06 18:30",
    notes: ["作品链接已提交", "请准备 1 分钟自我介绍", "地点：图书馆 A201"]
  },
  {
    id: "a2",
    clubId: "c4",
    clubName: "星火志愿联盟",
    status: "已录取",
    submittedAt: "2026-09-02 19:30",
    notes: ["已加入新生群", "本周六可参加迎新志愿服务"]
  }
];

export const adminMetrics = {
  totalClubs: clubs.length,
  totalApplications: 1248,
  acceptanceRate: "41%",
  topCategories: [
    { name: "科技", value: 312 },
    { name: "媒体", value: 268 },
    { name: "文体", value: 245 },
    { name: "志愿", value: 201 },
    { name: "学术", value: 146 },
    { name: "兴趣", value: 76 }
  ],
  pendingReviews: 7,
  approvedCampaigns: 29
};
