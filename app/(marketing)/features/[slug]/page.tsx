import { notFound } from "next/navigation";
import { getFeatureBySlug, featurePages } from "@/lib/pageContent";
import { ContentPageLayout } from "@/components/sections/ContentPageLayout";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return featurePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = getFeatureBySlug(slug);
  if (!content) return {};
  return {
    title: `${content.title} | CTOaaS`,
    description: content.metaDescription,
  };
}

export default async function FeatureSlugPage({ params }: Props) {
  const { slug } = await params;
  const content = getFeatureBySlug(slug);
  if (!content) notFound();
  return (
    <ContentPageLayout
      content={content}
      breadcrumb={{ label: "Features", href: "/features" }}
    />
  );
}
