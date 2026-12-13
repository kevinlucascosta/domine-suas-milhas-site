import { notFound, redirect } from "next/navigation";
import StudyDocumentReader from "@/components/study-document-reader";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { courseLessons } from "@/lib/course-lessons";

export const dynamic = "force-dynamic";

const documents = [
  "o-que-sao-milhas",
  "programas-de-fidelidade",
  ...courseLessons.map((lesson) => lesson.materialKey),
].filter((document): document is string => Boolean(document));

export function generateStaticParams() {
  return documents.map((document) => ({ document }));
}

export default async function MaterialPage({
  params,
}: {
  params: Promise<{ document: string }>;
}) {
  const { document } = await params;
  if (!documents.includes(document)) notFound();

  const supabase = await createServerSupabaseClient();
  const { data: claims, error: claimsError } = await supabase.auth.getClaims();
  const userId = claims?.claims.sub;
  if (claimsError || !userId) {
    redirect(`/cadastro?next=${encodeURIComponent(`/material/${document}`)}`);
  }

  const { data: entitlement, error: entitlementError } = await supabase
    .from("entitlements")
    .select("id")
    .eq("user_id", userId)
    .eq("status", "active")
    .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`)
    .limit(1)
    .maybeSingle();

  if (entitlementError || !entitlement) {
    redirect("/boas-vindas?status=pending");
  }

  return <StudyDocumentReader documentKey={document as Parameters<typeof StudyDocumentReader>[0]["documentKey"]} />;
}
