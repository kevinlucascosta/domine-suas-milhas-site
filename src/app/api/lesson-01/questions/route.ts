import { NextResponse } from "next/server";
import { lesson01ChallengeQuestions, lesson01ReviewQuestions } from "@/lib/lesson-01-content";
import { lesson01QuestionTranslations } from "@/lib/lesson-01-question-translations";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isTrustedRequestOrigin } from "@/lib/security/origin";

export const runtime = "nodejs";

const supportedLanguages = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"] as const;
type LessonLanguage = (typeof supportedLanguages)[number];

function localizeQuestion<T extends { id: string; prompt: string; options: string[]; explanation: string }>(
  question: T,
  language: LessonLanguage,
  includeAnswer: boolean,
) {
  const { correctIndex, explanation, ...publicQuestion } = question as T & { correctIndex: number };
  const translation = language === "pt-BR" || language === "pt-PT"
    ? undefined
    : lesson01QuestionTranslations[language]?.[question.id];
  const localized = translation ? { ...publicQuestion, ...translation } : publicQuestion;
  return includeAnswer ? { ...localized, correctIndex, explanation: translation?.explanation ?? explanation } : localized;
}

export async function GET(request: Request) {
  const supabase = await createServerSupabaseClient();
  const { data: claims, error: claimsError } = await supabase.auth.getClaims();
  const userId = claims?.claims.sub;
  if (claimsError || !userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { data: entitlement, error } = await supabase.from("entitlements").select("id").eq("user_id", userId).eq("status", "active").or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`).limit(1).maybeSingle();
  if (error) return NextResponse.json({ error: "access_check_unavailable" }, { status: 503 });
  if (!entitlement) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const language = new URL(request.url).searchParams.get("language");
  const selectedLanguage = supportedLanguages.includes(language as LessonLanguage)
    ? (language as LessonLanguage)
    : "pt-BR";

  const questions = [...lesson01ReviewQuestions, ...lesson01ChallengeQuestions];
  const { data: attempts, error: attemptsError } = await supabase
    .from("lesson_question_attempts")
    .select("question_id")
    .eq("user_id", userId)
    .in("question_id", questions.map((question) => question.id));
  if (attemptsError) return NextResponse.json({ error: "progress_unavailable" }, { status: 503 });
  const answeredIds = new Set((attempts ?? []).map((attempt) => attempt.question_id));

  return NextResponse.json({
      review: lesson01ReviewQuestions.map((question) => localizeQuestion(question, selectedLanguage, answeredIds.has(question.id))),
      challenge: lesson01ChallengeQuestions.map((question) => localizeQuestion(question, selectedLanguage, answeredIds.has(question.id))),
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

export async function POST(request: Request) {
  if (!isTrustedRequestOrigin(request)) {
    return NextResponse.json({ error: "untrusted_origin" }, { status: 403 });
  }
  let body: { questionId?: unknown; selectedIndex?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_answer" }, { status: 400 });
  }
  if (typeof body.questionId !== "string" || !Number.isInteger(body.selectedIndex) || (body.selectedIndex as number) < 0 || (body.selectedIndex as number) > 3) {
    return NextResponse.json({ error: "invalid_answer" }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  const { data: claims, error: claimsError } = await supabase.auth.getClaims();
  const userId = claims?.claims.sub;
  if (claimsError || !userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { data: entitlement, error: accessError } = await supabase
    .from("entitlements")
    .select("id")
    .eq("user_id", userId)
    .eq("status", "active")
    .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`)
    .limit(1)
    .maybeSingle();
  if (accessError) return NextResponse.json({ error: "access_check_unavailable" }, { status: 503 });
  if (!entitlement) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const question = [...lesson01ReviewQuestions, ...lesson01ChallengeQuestions]
    .find((candidate) => candidate.id === body.questionId);
  if (!question) return NextResponse.json({ error: "invalid_question" }, { status: 400 });
  const { data, error } = await supabase.rpc("record_lesson_question_attempt", {
    p_question_id: question.id,
    p_selected_index: body.selectedIndex as number,
  });
  if (error || !data?.[0]) {
    return NextResponse.json({ error: "answer_recording_unavailable" }, { status: 503, headers: { "Cache-Control": "private, no-store" } });
  }

  const language = new URL(request.url).searchParams.get("language");
  const selectedLanguage = supportedLanguages.includes(language as LessonLanguage) ? language as LessonLanguage : "pt-BR";
  const translation = selectedLanguage === "pt-BR" || selectedLanguage === "pt-PT"
    ? undefined
    : lesson01QuestionTranslations[selectedLanguage]?.[question.id];
  const result = data[0];
  return NextResponse.json({
    questionId: question.id,
    selectedIndex: result.selected_index,
    correctIndex: question.correctIndex,
    explanation: translation?.explanation ?? question.explanation,
    xpAwarded: result.xp_awarded,
    answeredAt: result.answered_at,
    newlyAnswered: result.newly_answered,
    isCorrect: result.selected_index === question.correctIndex,
  }, { headers: { "Cache-Control": "private, no-store" } });
}
