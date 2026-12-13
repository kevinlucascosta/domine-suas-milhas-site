export type CourseLessonOptionIndex = 0 | 1 | 2 | 3;
export type CourseLessonOptionOrder = readonly [
  CourseLessonOptionIndex,
  CourseLessonOptionIndex,
  CourseLessonOptionIndex,
  CourseLessonOptionIndex,
];

function stableHash(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash = Math.imul(hash ^ value.charCodeAt(index), 16777619);
  }
  return hash >>> 0;
}

export function getStableCourseLessonOptionOrder(
  questionId: string,
  originalCorrectIndex: CourseLessonOptionIndex,
) {
  const targetCorrectIndex = (stableHash(questionId) % 4) as CourseLessonOptionIndex;
  const distractorIndices = ([0, 1, 2, 3] as CourseLessonOptionIndex[])
    .filter((index) => index !== originalCorrectIndex)
    .sort(
      (left, right) =>
        stableHash(`${questionId}:${left}`) - stableHash(`${questionId}:${right}`),
    );
  const order = Array<CourseLessonOptionIndex>(4);
  order[targetCorrectIndex] = originalCorrectIndex;
  const remainingPositions = ([0, 1, 2, 3] as CourseLessonOptionIndex[])
    .filter((index) => index !== targetCorrectIndex);
  remainingPositions.forEach((position, index) => {
    order[position] = distractorIndices[index];
  });

  return {
    order: order as unknown as CourseLessonOptionOrder,
    correctIndex: targetCorrectIndex,
  };
}

export function reorderStableCourseLessonQuestion<
  T extends {
    id: string;
    correctIndex: CourseLessonOptionIndex;
    translations: Record<string, { options: readonly [string, string, string, string] }>;
  },
>(question: T): T {
  const { order, correctIndex } = getStableCourseLessonOptionOrder(
    question.id,
    question.correctIndex,
  );
  const translations = Object.fromEntries(
    Object.entries(question.translations).map(([language, translation]) => [
      language,
      {
        ...translation,
        options: order.map((sourceIndex) => translation.options[sourceIndex]) as unknown as readonly [
          string,
          string,
          string,
          string,
        ],
      },
    ]),
  ) as T["translations"];

  return { ...question, correctIndex, translations };
}
