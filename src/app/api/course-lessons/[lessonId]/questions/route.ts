import { NextResponse } from "next/server";
import { getCourseLessonQuestion, getCourseLessonQuestions, hasCourseLessonQuestionSet } from "@/lib/server/course-lesson-question-bank";
import { createServerSupabaseClient, createServiceRoleClient } from "@/lib/supabase/server";
import { isTrustedRequestOrigin } from "@/lib/security/origin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const supportedLanguages = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"] as const;
type LessonLanguage = (typeof supportedLanguages)[number];
type RouteContext = { params: Promise<{ lessonId: string }> };

async function authorizedStudent() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims.sub;
  if (error || !userId) return { error: "unauthorized" as const };

  const { data: entitlement, error: accessError } = await supabase
    .from("entitlements")
    .select("id")
    .eq("user_id", userId)
    .eq("status", "active")
    .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`)
    .limit(1)
    .maybeSingle();
  if (accessError) return { error: "access_check_unavailable" as const };
  if (!entitlement) return { error: "forbidden" as const };
  return { supabase, userId };
}

function authErrorResponse(error: string) {
  const status = error === "unauthorized" ? 401 : error === "forbidden" ? 403 : 503;
  return NextResponse.json({ error }, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function GET(request: Request, { params }: RouteContext) {
  const { lessonId } = await params;
  if (!hasCourseLessonQuestionSet(lessonId)) {
    return NextResponse.json({ error: "lesson_questions_unavailable" }, { status: 404 });
  }
  const access = await authorizedStudent();
  if (!("userId" in access) || !access.supabase) return authErrorResponse(access.error ?? "unauthorized");

  const language = new URL(request.url).searchParams.get("language");
  const selectedLanguage: LessonLanguage = supportedLanguages.includes(language as LessonLanguage)
    ? language as LessonLanguage
    : "pt-BR";
  const questions = getCourseLessonQuestions(lessonId, selectedLanguage);
  if (!questions) return NextResponse.json({ error: "lesson_questions_unavailable" }, { status: 404 });

  const { data: attempts, error } = await access.supabase
    .from("course_lesson_question_attempts")
    .select("question_id, selected_index, xp_awarded, answered_at")
    .eq("user_id", access.userId);
  if (error) return authErrorResponse("progress_unavailable");

  const attemptMap = new Map((attempts ?? []).map((attempt) => [attempt.question_id, attempt]));
  const includeSavedFeedback = (question: (typeof questions.review)[number]) => {
    const attempt = attemptMap.get(question.id);
    if (!attempt) return { ...question };
    const answer = getCourseLessonQuestion(lessonId, question.id);
    return {
      ...question,
      correctIndex: answer?.correctIndex,
      explanation: answer?.translations[selectedLanguage].explanation,
      selectedIndex: attempt.selected_index,
      answeredAt: attempt.answered_at,
      xpAwarded: attempt.xp_awarded,
    };
  };

  return NextResponse.json(
    { review: questions.review.map(includeSavedFeedback), challenge: questions.challenge.map(includeSavedFeedback) },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

export async function POST(request: Request, { params }: RouteContext) {
  if (!isTrustedRequestOrigin(request)) {
    return NextResponse.json({ error: "untrusted_origin" }, { status: 403 });
  }
  const { lessonId } = await params;
  if (!hasCourseLessonQuestionSet(lessonId)) {
    return NextResponse.json({ error: "lesson_questions_unavailable" }, { status: 404 });
  }
  const access = await authorizedStudent();
  if (!("userId" in access) || !access.supabase) return authErrorResponse(access.error ?? "unauthorized");

  let body: { questionId?: unknown; selectedIndex?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_answer" }, { status: 400 });
  }
  if (typeof body.questionId !== "string" || !Number.isInteger(body.selectedIndex) || (body.selectedIndex as number) < 0 || (body.selectedIndex as number) > 3) {
    return NextResponse.json({ error: "invalid_answer" }, { status: 400 });
  }

  const question = getCourseLessonQuestion(lessonId, body.questionId);
  if (!question) return NextResponse.json({ error: "invalid_question" }, { status: 400 });
  const selectedIndex = body.selectedIndex as number;
  const { data, error } = await createServiceRoleClient().rpc("record_course_lesson_question_attempt", {
    p_user_id: access.userId,
    p_question_id: question.id,
    p_selected_index: selectedIndex,
    p_correct_index: question.correctIndex,
    p_max_xp: question.points,
  });
  if (error || !data?.[0]) {
    return NextResponse.json({ error: "answer_recording_unavailable" }, { status: 503, headers: { "Cache-Control": "private, no-store" } });
  }

  const attempt = data[0];
  return NextResponse.json({
    questionId: question.id,
    selectedIndex: attempt.selected_index,
    correctIndex: question.correctIndex,
    explanation: question.translations[(supportedLanguages.includes(new URL(request.url).searchParams.get("language") as LessonLanguage)
      ? new URL(request.url).searchParams.get("language") as LessonLanguage
      : "pt-BR")].explanation,
    xpAwarded: attempt.xp_awarded,
    answeredAt: attempt.answered_at,
    newlyAnswered: attempt.newly_answered,
    isCorrect: attempt.selected_index === question.correctIndex,
  }, { headers: { "Cache-Control": "private, no-store" } });
}
