const isPreview = process.env.VERCEL_ENV === "preview";
export const isPublished =
  process.env.SITE_PUBLISHED === "true" &&
  Boolean(process.env.SITE_URL) &&
  !isPreview;
export const siteUrl = process.env.SITE_URL || "http://localhost:3000";
