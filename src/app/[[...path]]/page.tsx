import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import LearningSite from "@/components/learning-site";
import { publicSiteRoutes, siteRoutes } from "@/lib/site-routes";

type Props = { params: Promise<{ path?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return publicSiteRoutes.map(({ path }) => ({ path: path === "/" ? [] : path.slice(1).split("/") }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path = [] } = await params;
  const route = publicSiteRoutes.find((route) => route.path === `/${path.join("/")}`);
  // Route metadata is rendered statically in Brazilian Portuguese. The saved
  // browser preference lives in localStorage and is synchronized on the
  // client, so it cannot safely select per-user metadata during static build.
  return { title: route ? `${route.title} | Milhas Rotadas — Domine suas Milhas` : "Milhas Rotadas — Domine suas Milhas" };
}
export default async function Page({ params }: Props) {
  const { path = [] } = await params;
  const route = publicSiteRoutes.find((route) => route.path === `/${path.join("/")}`);
  if (!route) notFound();
  const pageIndex = siteRoutes.findIndex((candidate) => candidate.path === route.path);
  return (
    <Suspense fallback={<main className="app-shell" aria-busy="true" />}>
      <LearningSite pageIndex={pageIndex} />
    </Suspense>
  );
}
