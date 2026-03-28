export type InterestTag =
  | "学术科研"
  | "编程科技"
  | "商业创业"
  | "演讲辩论"
  | "音乐舞蹈"
  | "摄影设计"
  | "体育运动"
  | "志愿公益"
  | "媒体运营"
  | "社交联谊";

export type GoalTag =
  | "技能提升"
  | "比赛经历"
  | "社交拓展"
  | "公益实践"
  | "作品积累"
  | "放松娱乐"
  | "领导力锻炼"
  | "实习/求职加分";

export type TimeCommitment = "1 小时以内" | "1-3 小时" | "3-5 小时" | "5 小时以上";

export type InterviewPreference =
  | "接受面试和培训"
  | "接受简单面试"
  | "希望尽量低门槛加入";

export type MajorType =
  | "理工科"
  | "文史哲"
  | "经管类"
  | "艺术设计类"
  | "医药健康类"
  | "教育类"
  | "暂不确定 / 不限";

export type PersonalityTag =
  | "外向表达"
  | "组织策划"
  | "执行落实"
  | "创意创作"
  | "深度研究"
  | "团队协作";

export type ClubCategory = "学术" | "科技" | "文体" | "志愿" | "兴趣" | "媒体";

export type UserRole = "student" | "manager";

export interface AuthUser {
  name: string;
  studentId: string;
  role: UserRole;
  mode: "login" | "guest";
}

export interface Club {
  id: string;
  slug: string;
  name: string;
  category: ClubCategory;
  tagline: string;
  coverImage: string;
  tags: string[];
  intro: string;
  positioning: string;
  activityFormats: string[];
  highlights: string[];
  pastActivities: string[];
  requirements: string[];
  interviewNote: string;
  weeklyCommitment: TimeCommitment;
  activityFrequency: string;
  requiresInterview: boolean;
  newbieFriendly: boolean;
  contactWindow: string;
  faq: { question: string; answer: string }[];
  matchTraits: {
    interests: InterestTag[];
    goals: GoalTag[];
    personalities: PersonalityTag[];
    majors: MajorType[];
    time: TimeCommitment[];
    interview: InterviewPreference[];
  };
}

export interface QuestionnaireAnswers {
  interests: InterestTag[];
  goals: GoalTag[];
  weeklyTime: TimeCommitment;
  interviewPreference: InterviewPreference;
  major: MajorType;
  personalities: PersonalityTag[];
}

export interface RecommendationResult {
  club: Club;
  score: number;
  breakdown: {
    interestScore: number;
    goalScore: number;
    timeScore: number;
    interviewScore: number;
    majorScore: number;
    personalityScore: number;
  };
  reasons: string[];
}

export interface ApplicationRecord {
  id: string;
  clubId: string;
  clubName: string;
  status: "已报名" | "待审核" | "面试通知" | "结果通知" | "已录取" | "未录取";
  submittedAt: string;
  interviewAt?: string;
  notes: string[];
}

export interface CommunityPost {
  id: string;
  clubCategory: ClubCategory | "综合";
  title: string;
  author: string;
  role: "新生" | "学长学姐" | "社团负责人";
  likes: number;
  createdAt: string;
  content: string;
  replies: {
    author: string;
    role: "新生" | "学长学姐" | "社团负责人";
    content: string;
  }[];
}

export interface ManagerClub {
  id: string;
  clubId: string;
  managerTitle: string;
}

export interface ManagerApplicant {
  id: string;
  clubId: string;
  name: string;
  studentId: string;
  major: MajorType;
  interests: InterestTag[];
  submittedAt: string;
  status: "待审核" | "待面试" | "已录取" | "未录取";
  note: string;
  profileSummary: string;
}
