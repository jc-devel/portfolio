import type { APIRoute } from "astro";

// Only canonical, indexable pages belong in the sitemap.
const routes = ["/", "/personal"];

export const GET: APIRoute = ({ site }) => {
  if (!site)
    throw new Error("Configure site in astro.config.mjs before building.");
  const urls = routes.map(
    (path) => `<url><loc>${new URL(path, site).href}</loc></url>`,
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
