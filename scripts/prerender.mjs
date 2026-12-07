import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const publicDir = path.join(rootDir, 'public');

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeJsonLd = (data) =>
  JSON.stringify(data).replace(/</g, '\\u003c');

function replaceOrInsertMeta(html, attrName, attrValue, content) {
  const escaped = escapeHtml(content);
  const regex = new RegExp(
    `<meta\\s+${attrName}=["']${attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*\\/?>`,
    'i'
  );
  const replacement = `<meta ${attrName}="${attrValue}" content="${escaped}" />`;
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n</head>`);
}

function applySeoToTemplate(template, routePath, seo) {
  let out = template;
  if (!seo) return out;

  const fullTitle = seo.title.includes('ANVRiksh')
    ? seo.title
    : `${seo.title} | ANVRiksh`;
  const canonical =
    seo.canonicalUrl ||
    `https://anvriksh.com${routePath === '/' ? '/' : routePath}`;
  const ogImagePath = seo.ogImage || '/og-image.jpg';
  const resolvedImage = ogImagePath.startsWith('http')
    ? ogImagePath
    : `https://anvriksh.com${ogImagePath.startsWith('/') ? ogImagePath : `/${ogImagePath}`}`;
  const imageType = resolvedImage.endsWith('.png') ? 'image/png' : 'image/jpeg';

  out = out.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(fullTitle)}</title>`
  );

  out = replaceOrInsertMeta(out, 'name', 'description', seo.description);
  if (seo.keywords) {
    out = replaceOrInsertMeta(out, 'name', 'keywords', seo.keywords);
  }
  out = replaceOrInsertMeta(
    out,
    'name',
    'robots',
    'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  );

  out = out.replace(
    /<link\s+rel=["']canonical["'][^>]*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`
  );

  out = replaceOrInsertMeta(out, 'property', 'og:type', seo.ogType || 'website');
  out = replaceOrInsertMeta(out, 'property', 'og:url', canonical);
  out = replaceOrInsertMeta(out, 'property', 'og:title', fullTitle);
  out = replaceOrInsertMeta(out, 'property', 'og:description', seo.description);
  out = replaceOrInsertMeta(out, 'property', 'og:image', resolvedImage);
  out = replaceOrInsertMeta(out, 'property', 'og:image:secure_url', resolvedImage);
  out = replaceOrInsertMeta(out, 'property', 'og:image:type', imageType);

  out = replaceOrInsertMeta(out, 'name', 'twitter:title', fullTitle);
  out = replaceOrInsertMeta(out, 'name', 'twitter:description', seo.description);
  out = replaceOrInsertMeta(out, 'name', 'twitter:image', resolvedImage);
  if (seo.twitterHandle) {
    out = replaceOrInsertMeta(out, 'name', 'twitter:site', seo.twitterHandle);
  }

  if (seo.structuredData) {
    const ldTag = `<script id="dynamic-page-seo" type="application/ld+json">${escapeJsonLd(seo.structuredData)}</script>`;
    out = out.replace('</head>', `  ${ldTag}\n</head>`);
  }

  return out;
}

async function run() {
  const ssrEntryPath = pathToFileURL(
    path.join(ssrDir, 'entry-prerender.js')
  ).href;
  const { renderRoute, PRERENDER_ROUTES, ARTICLE_FILES } = await import(
    ssrEntryPath
  );

  const templatePath = path.join(distDir, 'index.html');
  const templateHtml = fs.readFileSync(templatePath, 'utf-8');

  const preloadedArticles = {};
  for (const [slug, relFile] of Object.entries(ARTICLE_FILES)) {
    const cleanRel = relFile.replace(/^\/+/, '');
    const fullPath = path.join(publicDir, cleanRel);
    if (fs.existsSync(fullPath)) {
      preloadedArticles[slug] = fs.readFileSync(fullPath, 'utf-8');
    }
  }

  let renderedCount = 0;
  for (const routePath of PRERENDER_ROUTES) {
    const { html, seo } = renderRoute(routePath, preloadedArticles);

    let pageHtml = templateHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${html}</div>`
    );
    pageHtml = applySeoToTemplate(pageHtml, routePath, seo);

    if (routePath === '/') {
      fs.writeFileSync(templatePath, pageHtml, 'utf-8');
    } else {
      const cleanRoute = routePath.replace(/^\/+/, '');
      const outPath = path.join(distDir, '_seo', `${cleanRoute}.html`);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, pageHtml, 'utf-8');
    }
    renderedCount += 1;
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Pre-rendered ${renderedCount} SEO routes cleanly.`);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
