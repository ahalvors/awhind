#!/usr/bin/env node

const fs = require('fs');

const posts = JSON.parse(fs.readFileSync('posts.json', 'utf8'));
const articles = fs.existsSync('articles.json') 
  ? JSON.parse(fs.readFileSync('articles.json', 'utf8'))
  : [];

const staticUrls = [
  { loc: 'https://awhind.com/school/', lastmod: '2026-10-25', priority: '0.8' },
  { loc: 'https://awhind.com/', lastmod: '2026-09-02', priority: '1.0' },
  { loc: 'https://awhind.com/shadow-ai/', lastmod: '2026-09-02', priority: '0.9' },
  { loc: 'https://awhind.com/capabilities/service-desk/', lastmod: '2026-09-02', priority: '0.8' },
  { loc: 'https://awhind.com/capabilities/ai-governance/', lastmod: '2026-09-02', priority: '0.8' },
  { loc: 'https://awhind.com/capabilities/endpoint-ops/', lastmod: '2026-09-02', priority: '0.8' },
  { loc: 'https://awhind.com/capabilities/global-noc/', lastmod: '2026-09-02', priority: '0.8' },
  { loc: 'https://awhind.com/security-checklist/', lastmod: '2026-10-26', priority: '0.8' },
  { loc: 'https://awhind.com/keyring/', lastmod: '2026-10-18', priority: '0.8' },
  { loc: 'https://awhind.com/disclosure/', lastmod: '2026-11-19', priority: '0.4' },
  { loc: 'https://awhind.com/privacy/', lastmod: '2026-11-24', priority: '0.3' },
  { loc: 'https://awhind.com/terms/', lastmod: '2026-11-24', priority: '0.3' }
];

const briefingUrls = posts.map(post => ({
  loc: `https://awhind.com/briefing/${post.slug || post.date}/`,
  lastmod: post.date,
  priority: '0.6'
}));

const articleUrls = articles.map(article => ({
  loc: `https://awhind.com/articles/${article.slug}/`,
  lastmod: article.date,
  priority: '0.7'
}));

const allUrls = [...staticUrls, ...articleUrls, ...briefingUrls];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

fs.writeFileSync('sitemap.xml', sitemap, 'utf8');
console.log(`Generated sitemap.xml with ${allUrls.length} URLs (${staticUrls.length} static + ${articleUrls.length} articles + ${briefingUrls.length} briefings)`);
