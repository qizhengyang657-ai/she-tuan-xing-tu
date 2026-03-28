import {
  GoalTag,
  InterestTag,
  InterviewPreference,
  MajorType,
  PersonalityTag,
  TimeCommitment
} from "@/lib/types";

export const interestOptions: InterestTag[] = [
  "学术科研",
  "编程科技",
  "商业创业",
  "演讲辩论",
  "音乐舞蹈",
  "摄影设计",
  "体育运动",
  "志愿公益",
  "媒体运营",
  "社交联谊"
];

export const goalOptions: GoalTag[] = [
  "技能提升",
  "比赛经历",
  "社交拓展",
  "公益实践",
  "作品积累",
  "放松娱乐",
  "领导力锻炼",
  "实习/求职加分"
];

export const timeOptions: TimeCommitment[] = ["1 小时以内", "1-3 小时", "3-5 小时", "5 小时以上"];

export const interviewOptions: InterviewPreference[] = [
  "接受面试和培训",
  "接受简单面试",
  "希望尽量低门槛加入"
];

export const majorOptions: MajorType[] = [
  "理工科",
  "文史哲",
  "经管类",
  "艺术设计类",
  "医药健康类",
  "教育类",
  "暂不确定 / 不限"
];

export const personalityOptions: PersonalityTag[] = [
  "外向表达",
  "组织策划",
  "执行落实",
  "创意创作",
  "深度研究",
  "团队协作"
];
