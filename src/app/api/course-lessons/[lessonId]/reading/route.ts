import { NextResponse } from "next/server";
import { hasCourseLessonReading, getCourseLessonReading } from "@/lib/server/course-lesson-reading-bank";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const supportedLanguages = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"] as const;
type LessonLanguage = (typeof supportedLanguages)[number];
type RouteContext = { params: Promise<{ lessonId: string }> };

function errorResponse(error: "unauthorized" | "forbidden" | "access_check_unavailable") {
  const status = error === "unauthorized" ? 401 : error === "forbidden" ? 403 : 503;
  return NextResponse.json({ error }, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}

export async function GET(request: Request, { params }: RouteContext) {
  const { lessonId } = await params;
  if (!hasCourseLessonReading(lessonId)) {
    return NextResponse.json({ error: "lesson_reading_unavailable" }, {
      status: 404,
      headers: { "Cache-Control": "private, no-store" },
    });
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims.sub;
  if (error || !userId) return errorResponse("unauthorized");

  const { data: entitlement, error: accessError } = await supabase
    .from("entitlements")
    .select("id")
    .eq("user_id", userId)
    .eq("status", "active")
    .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`)
    .limit(1)
    .maybeSingle();
  if (accessError) return errorResponse("access_check_unavailable");
  if (!entitlement) return errorResponse("forbidden");

  const requestedLanguage = new URL(request.url).searchParams.get("language");
  const language: LessonLanguage = supportedLanguages.includes(requestedLanguage as LessonLanguage)
    ? requestedLanguage as LessonLanguage
    : "pt-BR";
  const pages = getCourseLessonReading(lessonId, language);
  if (!pages) return errorResponse("access_check_unavailable");

  return NextResponse.json({ lessonId, language, pages }, {
    headers: {
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      Vary: "Cookie",
    },
  });
}
