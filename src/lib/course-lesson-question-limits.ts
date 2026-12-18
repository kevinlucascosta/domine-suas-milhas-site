export type CourseLessonQuestionCounts = Readonly<{ review: number; challenge: number }>;

export function limitCourseLessonQuestions<T extends { kind: "review" | "challenge" }>(
  questions: readonly T[],
  limits: CourseLessonQuestionCounts,
): T[] {
  let reviewCount = 0;
  let challengeCount = 0;
  const selected = questions.filter((question) => {
    if (question.kind === "review") {
      if (reviewCount >= limits.review) return false;
      reviewCount += 1;
      return true;
    }
    if (challengeCount >= limits.challenge) return false;
    challengeCount += 1;
    return true;
  });

  if (reviewCount !== limits.review || challengeCount !== limits.challenge) {
    throw new Error("course_lesson_question_count_mismatch");
  }
  return selected;
}
