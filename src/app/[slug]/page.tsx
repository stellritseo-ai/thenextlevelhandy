import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicesHubPage from "@/components/ServicesHubPage";
import DedicatedAboutPage from "@/components/inner/DedicatedAboutPage";
import DedicatedServicePage from "@/components/inner/DedicatedServicePage";
import DedicatedContactPage from "@/components/inner/DedicatedContactPage";
import DedicatedWorksPage from "@/components/inner/DedicatedWorksPage";
import DedicatedReviewsPage from "@/components/inner/DedicatedReviewsPage";
import type { PageContentNode } from "@/components/inner/extractPageContent";
import siteData from "@/data/siteData.json";

import aboutUs from "@/data/pages/about-us.json";
import ourWorks from "@/data/pages/our-works.json";
import reviews from "@/data/pages/reviews.json";
import contactUs from "@/data/pages/contact-us.json";
import handyman from "@/data/pages/handyman.json";
import generalContractor from "@/data/pages/general-contractor.json";
import drywallContractors from "@/data/pages/drywall-contractors.json";
import bathroomRemodel from "@/data/pages/bathroom-remodel.json";
import windowInstallation from "@/data/pages/window-installation.json";
import kitchenRemodel from "@/data/pages/kitchen-remodel.json";
import floorInstallation from "@/data/pages/floor-installation.json";
import freeEstimate from "@/data/pages/free-estimate.json";

const PAGE_DATA_BY_SLUG: Record<string, PageContentNode[]> = {
  "about-us": aboutUs as PageContentNode[],
  "our-works": ourWorks as PageContentNode[],
  reviews: reviews as PageContentNode[],
  "contact-us": contactUs as PageContentNode[],
  handyman: handyman as PageContentNode[],
  "general-contractor": generalContractor as PageContentNode[],
  "drywall-contractors": drywallContractors as PageContentNode[],
  "bathroom-remodel": bathroomRemodel as PageContentNode[],
  "window-installation": windowInstallation as PageContentNode[],
  "kitchen-remodel": kitchenRemodel as PageContentNode[],
  "floor-installation": floorInstallation as PageContentNode[],
  "free-estimate": freeEstimate as PageContentNode[],
};

const PAGE_SLUGS = [
  "about-us",
  "services",
  "our-works",
  "reviews",
  "contact-us",
  "handyman",
  "general-contractor",
  "drywall-contractors",
  "bathroom-remodel",
  "window-installation",
  "kitchen-remodel",
  "floor-installation",
  "free-estimate",
] as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGE_SLUGS.map((slug) => ({ slug }));
}

function getPageMeta(slug: string) {
  const pages = siteData.pages as Record<
    string,
    {
      id: string;
      slug: string;
      title: string;
      seoTitle: string;
      seoDescription: string;
      ogImage: string;
    }
  >;
  return pages[slug] || null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageMeta(slug);
  if (!page) return {};

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      siteName: siteData.siteName,
      images: [{ url: page.ogImage }],
    },
  };
}

export default async function DedicatedPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!PAGE_SLUGS.includes(slug as (typeof PAGE_SLUGS)[number])) {
    notFound();
  }

  const page = getPageMeta(slug);
  if (!page) {
    notFound();
  }

  if (slug === "services") {
    return <ServicesHubPage />;
  }

  const elements = PAGE_DATA_BY_SLUG[slug];
  if (!elements) {
    notFound();
  }

  if (slug === "about-us") {
    return <DedicatedAboutPage pageTitle={page.title} elements={elements} />;
  }

  if (slug === "contact-us" || slug === "free-estimate") {
    return (
      <DedicatedContactPage
        slug={slug}
        pageTitle={page.title}
        elements={elements}
      />
    );
  }

  if (slug === "our-works") {
    return <DedicatedWorksPage pageTitle={page.title} elements={elements} />;
  }

  if (slug === "reviews") {
    return <DedicatedReviewsPage pageTitle={page.title} elements={elements} />;
  }

  return (
    <DedicatedServicePage
      slug={slug}
      pageTitle={page.title}
      elements={elements}
    />
  );
}
