import { routes } from '../config/site.js';

/* Sitemap for search engines, built from the routes in site.js. Pages that exist in both
   languages point to each other. Sections (addresses with #) are left out. */
const pages = new Set([...Object.keys(routes.hr), ...Object.keys(routes.de)]);

export const GET = ({ site }) => {
	const entries = [...pages].flatMap((key) => {
		const versions = Object.entries(routes)
			.map(([lang, list]) => [lang, list[key]])
			.filter(([, path]) => path && !path.includes('#'));
		const links = versions
			.map(([lang, path]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${new URL(path, site)}"/>`)
			.join('');
		return versions.map(([, path]) => `<url><loc>${new URL(path, site)}</loc>${versions.length > 1 ? links : ''}</url>`);
	});
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
