import { notFound } from "next/navigation";
import { getIntegrationBySlug, integrationPages } from "@/lib/pageContent";
import { ContentPageLayout } from "@/components/sections/ContentPageLayout";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return integrationPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = getIntegrationBySlug(slug);
  if (!content) return {};
  return {
    title: `${content.title} | CTOaaS`,
    description: content.metaDescription,
  };
}

export default async function IntegrationSlugPage({ params }: Props) {
  const { slug } = await params;
  const content = getIntegrationBySlug(slug);
  if (!content) notFound();
  return (
    <ContentPageLayout
      content={content}
      breadcrumb={{ label: "Integrations", href: "/integrations" }}
    />
  );
}
