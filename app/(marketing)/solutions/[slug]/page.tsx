import { notFound } from "next/navigation";
import { getSolutionBySlug, solutionPages } from "@/lib/pageContent";
import { ContentPageLayout } from "@/components/sections/ContentPageLayout";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return solutionPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = getSolutionBySlug(slug);
  if (!content) return {};
  return {
    title: `${content.title} | CTOaaS`,
    description: content.metaDescription,
  };
}

export default async function SolutionSlugPage({ params }: Props) {
  const { slug } = await params;
  const content = getSolutionBySlug(slug);
  if (!content) notFound();
  return (
    <ContentPageLayout
      content={content}
      breadcrumb={{ label: "Solutions", href: "/solutions" }}
    />
  );
}
