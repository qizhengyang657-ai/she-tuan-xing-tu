import { clubs } from "@/lib/data";
import { QuestionnaireAnswers, RecommendationResult } from "@/lib/types";

const weights = {
  interests: 28,
  goals: 22,
  weeklyTime: 16,
  interviewPreference: 12,
  major: 8,
  personalities: 14
} as const;

function overlapScore(userValues: string[], targetValues: string[], weight: number) {
  if (!userValues.length || !targetValues.length) return 0;
  const matches = userValues.filter((value) => targetValues.includes(value)).length;
  return (matches / userValues.length) * weight;
}

function singleValueScore(userValue: string, targetValues: string[], weight: number) {
  return targetValues.includes(userValue) ? weight : weight * 0.2;
}

export function generateRecommendations(answers: QuestionnaireAnswers): RecommendationResult[] {
  return clubs
    .map((club) => {
      const interestScore = overlapScore(answers.interests, club.matchTraits.interests, weights.interests);
      const goalScore = overlapScore(answers.goals, club.matchTraits.goals, weights.goals);
      const timeScore = singleValueScore(answers.weeklyTime, club.matchTraits.time, weights.weeklyTime);
      const interviewScore = singleValueScore(
        answers.interviewPreference,
        club.matchTraits.interview,
        weights.interviewPreference
      );
      const majorScore = singleValueScore(answers.major, club.matchTraits.majors, weights.major);
      const personalityScore = overlapScore(
        answers.personalities,
        club.matchTraits.personalities,
        weights.personalities
      );

      const rawScore = interestScore + goalScore + timeScore + interviewScore + majorScore + personalityScore;
      const score = Math.min(99, Math.round(rawScore));

      const matchedInterest =
        club.matchTraits.interests.find((item) => answers.interests.includes(item)) ?? club.matchTraits.interests[0];
      const matchedGoal = club.matchTraits.goals.find((item) => answers.goals.includes(item)) ?? club.matchTraits.goals[0];

      const reasons = [
        `${club.name} 和你的兴趣方向有明显重合，尤其贴近你关注的「${matchedInterest}」。`,
        `它更适合希望获得「${matchedGoal}」的新生，这一点和你的目标比较一致。`,
        club.matchTraits.time.includes(answers.weeklyTime)
          ? `你当前的时间投入偏好与社团节奏匹配，${club.weeklyCommitment} 的参与强度比较顺手。`
          : `虽然社团推荐投入为 ${club.weeklyCommitment}，但如果你愿意多投入一些，也能获得更明显的成长回报。`,
        club.requiresInterview
          ? `加入方式是「${club.interviewNote}」，和你对加入门槛的接受度基本兼容。`
          : "这个社团加入流程比较轻量，适合希望先低门槛体验、再决定是否深入参与的新生。"
      ];

      return {
        club,
        score,
        breakdown: {
          interestScore: Math.round(interestScore),
          goalScore: Math.round(goalScore),
          timeScore: Math.round(timeScore),
          interviewScore: Math.round(interviewScore),
          majorScore: Math.round(majorScore),
          personalityScore: Math.round(personalityScore)
        },
        reasons
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

export function summarizeProfile(answers: QuestionnaireAnswers) {
  return {
    headline: `你更偏向 ${answers.interests.slice(0, 2).join(" / ")} 方向，重视 ${answers.goals.slice(0, 2).join("、")}。`,
    detail: `从问卷画像看，你更适合 ${answers.weeklyTime} 左右投入、且对「${answers.interviewPreference}」接受度较高的成长型社团。`
  };
}

export function getActivityHints(answers: QuestionnaireAnswers) {
  const hints = new Set<string>();

  if (answers.interests.includes("编程科技")) hints.add("项目共创日");
  if (answers.interests.includes("摄影设计")) hints.add("作品点评会");
  if (answers.interests.includes("演讲辩论")) hints.add("表达训练营");
  if (answers.interests.includes("志愿公益")) hints.add("社区服务行动");
  if (answers.goals.includes("社交拓展")) hints.add("跨社团破冰夜");
  if (answers.goals.includes("比赛经历")) hints.add("新生组队赛");

  return Array.from(hints).slice(0, 4);
}

export const recommendationLogicSummary = [
  { label: "兴趣方向", weight: "28%", desc: "优先识别你真正想长期投入的主题领域，减少盲选。" },
  { label: "想获得什么", weight: "22%", desc: "判断你更看重成长、社交、作品还是竞赛回报。" },
  { label: "时间投入", weight: "16%", desc: "确保推荐结果与你能持续参与的节奏更匹配。" },
  { label: "加入门槛偏好", weight: "12%", desc: "匹配你对面试和培训的接受度，减少报名落差。" },
  { label: "专业背景", weight: "8%", desc: "帮助识别专业相关社团的上手成本与潜在增益。" },
  { label: "性格偏好", weight: "14%", desc: "让推荐理由更可解释，帮助用户建立信任感。" }
];
