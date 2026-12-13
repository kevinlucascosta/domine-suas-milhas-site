import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { courseLessons } from "@/lib/course-lessons";

export const runtime = "nodejs";

const documentFiles = {
  "o-que-sao-milhas": {
    filename: "o-que-sao-milhas.pdf",
    directory: "lesson-01",
  },
  "programas-de-fidelidade": {
    filename: "programas-de-fidelidade.pdf",
    directory: "lesson-01",
  },
  ...Object.fromEntries(
    courseLessons.map((lesson) => [
      lesson.materialKey,
      { filename: `${lesson.materialKey}.pdf`, directory: "course-materials" },
    ]),
  ),
} as Record<string, { filename: string; directory: string }>;

const translatedLocales = new Set(["en", "es", "pt-PT", "ja", "zh"]);

type DocumentKey = keyof typeof documentFiles;

function isDocumentKey(value: string): value is DocumentKey {
  return Object.hasOwn(documentFiles, value);
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ document: string }> },
) {
  const { document } = await params;
  if (!isDocumentKey(document)) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const supabase = await createServerSupabaseClient();
  const { data: claims, error: claimsError } = await supabase.auth.getClaims();
  if (claimsError) {
    return NextResponse.json({ error: "authentication_unavailable" }, { status: 503 });
  }

  const userId = claims?.claims.sub;

  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { data: entitlement, error: entitlementError } = await supabase
    .from("entitlements")
    .select("id")
    .eq("user_id", userId)
    .eq("status", "active")
    .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`)
    .limit(1)
    .maybeSingle();

  if (entitlementError) {
    return NextResponse.json({ error: "access_check_unavailable" }, { status: 503 });
  }

  if (!entitlement) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const material = documentFiles[document];
  const requestedLanguage = new URL(request.url).searchParams.get("language");
  const translated = material.directory === "course-materials"
    && requestedLanguage !== null
    && requestedLanguage !== "pt-BR";
  if (translated && !translatedLocales.has(requestedLanguage)) {
    return NextResponse.json({ error: "unsupported_language" }, { status: 400 });
  }
  const filePath = translated
    ? join(process.cwd(), "private", "course-materials-translated", requestedLanguage!, material.filename)
    : join(process.cwd(), "private", material.directory, material.filename);
  const file = await readFile(
    filePath,
  );
  const downloadFilename = translated
    ? `${document}-${requestedLanguage}.pdf`
    : material.filename;

  return new NextResponse(file, {
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Disposition": `inline; filename="${downloadFilename}"`,
      "Content-Type": "application/pdf",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
