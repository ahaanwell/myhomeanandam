import { notFound } from "next/navigation";
import BlogDetailsPage from "./BlogDetailsPage";
import { fetchBlogBySlug } from "@/lib/blogs";
import { SITE_URL } from "@/lib/seo";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { blog } = resolvedParams;
  const blogData = await fetchBlogBySlug(blog);
  if (!blogData) notFound();
  return <BlogDetailsPage blogData={blogData} />
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { blog } = resolvedParams;

  const blogData = await fetchBlogBySlug(blog)
  if (!blogData) return {};

  const title = blogData?.metaTitle || blogData?.title;
  const description = blogData?.metaDescription || "";

  return {
    alternates: {
      canonical: `${SITE_URL}/${encodeURIComponent(blog)}`,
    },
    title,
    description,
    openGraph: {
      title,
      description,
      images: blogData?.featuredImage
        ? [
            {
              url: blogData?.featuredImage.url,
              width: 1200,
              height: 630,
              alt: blogData?.title,
            },
          ]
        : [],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: blogData?.featuredImage ? [blogData?.featuredImage?.url] : [],
    },
  };
}