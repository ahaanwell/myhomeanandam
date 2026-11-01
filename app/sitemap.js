import { fetchBlogs } from "@/lib/blogs";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap() {
  let blogs = [];

  try {
    blogs = await fetchBlogs();
  } catch (error) {
    console.error("Failed to fetch blogs for sitemap:", error);
  }

  const blogUrls = blogs.map((blog) => {
    const url = new URL(
      `/${encodeURIComponent(blog.slug)}`,
      SITE_URL
    ).toString();
    const modified = new Date(blog.updatedAt || blog.createdAt);

    return {
      url,
      ...(Number.isNaN(modified.getTime()) ? {} : { lastModified: modified }),
    };
  });

  const staticPages = [
    "",
    "/price",
    "/floor-plan",
    "/location",
    "/master-plan",
    "/amenities",
  ].map((path) => ({ url: new URL(path, SITE_URL).toString() }));

  return [...staticPages, ...blogUrls];
}