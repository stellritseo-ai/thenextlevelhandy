import React from "react";
import type { Metadata } from "next";
import DedicatedServicePage from "@/components/inner/DedicatedServicePage";
import type { PageContentNode } from "@/components/inner/extractPageContent";
import postElements from "@/data/pages/handyman-near-me-bradley-il.json";
import siteData from "@/data/siteData.json";

const postMeta = siteData.pages["handyman-near-me-bradley-il"];

export const metadata: Metadata = {
  title: postMeta.seoTitle,
  description: postMeta.seoDescription,
  openGraph: {
    title: postMeta.seoTitle,
    description: postMeta.seoDescription,
    siteName: siteData.siteName,
    type: "article",
    images: [{ url: postMeta.ogImage }],
  },
};

export default function HandymanBradleyPostPage() {
  return (
    <DedicatedServicePage
      slug="handyman"
      pageTitle={postMeta.title}
      elements={postElements as PageContentNode[]}
      isArticle={true}
    />
  );
}
