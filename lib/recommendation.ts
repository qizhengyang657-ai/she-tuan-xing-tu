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

      const reasons = [
        `${club.name} 与你的兴趣方向有 ${answers.interests.filter((item) =>
          club.matchTraits.interests.includes(item)
        ).length} 项直接重合，尤其贴近 ${club.matchTraits.interests.find((item) => answers.interests.includes(item)) ?? club.matchTraits.interests[0]}。`,
        `它更适合希望获得 ${club.matchTraits.goals.find((item) => answers.goals.includes(item)) ?? club.matchTraits.goals[0]} 的新生，与你的目标一致。`,
        club.matchTraits.time.includes(answers.weeklyTime)
          ? `你的时间投入偏好与社团节奏匹配，当前为 ${club.weeklyCommitment} 强度。`
          : `虽然该社团时间节奏为 ${club.weeklyCommitment}，但如果你愿意提高投入，成长回报会更明显。`,
        club.requiresInterview
          ? `该社团的加入门槛为“${club.interviewNote}”，与你的加入预期基本兼容。`
          : "该社团加入流程相对轻量，适合希望先低门槛体验再决定深度参与的新生。"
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
    headline: `你偏向 ${answers.interests.slice(0, 2).join(" / ")} 型社团，重视 ${answers.goals.slice(0, 2).join("、")}。`,
    detail: `从画像看，你更适合 ${answers.weeklyTime} 左右投入、${answers.interviewPreference} 的成长型组织。`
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
  { label: "兴趣方向", weight: "28%", desc: "优先识别你最想长期投入的主题领域，避免只看名字盲选。" },
  { label: "想获得什么", weight: "22%", desc: "判断你更看重成长、社交、作品还是比赛回报。" },
  { label: "时间投入", weight: "16%", desc: "确保推荐结果与你能持续参与的节奏相匹配。" },
  { label: "加入门槛偏好", weight: "12%", desc: "匹配你对面试/培训的接受度，减少报名落差。" },
  { label: "专业背景", weight: "8%", desc: "用于识别专业相关社团的上手成本与增益。" },
  { label: "性格偏好", weight: "14%", desc: "让推荐理由更可解释，告诉你为什么“适合你”。" }
];
