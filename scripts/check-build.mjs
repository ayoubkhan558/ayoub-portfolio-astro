import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
const root = resolve("dist");
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
const files = walk(root);
const pages = files.filter((p) => p.endsWith(".html"));
// Use an exact-case file list so Windows builds also catch paths that would
// fail on a case-sensitive production server.
const fileSet = new Set(files);
const pageIds = new Map(
  pages.map((page) => [
    page,
    new Set(
      Array.from(
        readFileSync(page, "utf8").matchAll(/\s(?:id|name)="([^"]+)"/g),
        (m) => m[1],
      ),
    ),
  ]),
);
const site = new URL(
  process.env.SITE_URL ||
    JSON.parse(readFileSync("src/data/portfolio.json", "utf8")).profile.website,
);
const problems = [];
let refs = 0;
const external = new Set();
function checkReference(source, raw, checkAnchor = false) {
  const value = raw.trim().replaceAll("&amp;", "&");
  if (
    !value ||
    value === "#" ||
    /^(?:data|blob|mailto|tel|javascript):/i.test(value)
  )
    return;
  try {
    const route =
      "/" +
      relative(root, source)
        .split(sep)
        .join("/")
        .replace(/index\.html$/, "");
    const url = new URL(value, new URL(route, site));
    if (!["http:", "https:"].includes(url.protocol)) return;
    if (url.origin !== site.origin) {
      external.add(url.href);
      return;
    }
    refs++;
    const file = resolve(root, "." + decodeURIComponent(url.pathname));
    const target = [file, join(file, "index.html"), `${file}.html`].find((p) =>
      fileSet.has(p),
    );
    if (!target) {
      problems.push(`${source}: missing ${value}`);
    } else if (
      checkAnchor &&
      url.hash &&
      pageIds.has(target) &&
      !pageIds.get(target).has(decodeURIComponent(url.hash.slice(1)))
    ) {
      problems.push(`${source}: missing anchor ${value}`);
    }
  } catch {
    problems.push(`${source}: invalid reference ${value}`);
  }
}
function checkCss(source, css) {
  for (const match of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/gi)) {
    if (!match[1].startsWith("#")) checkReference(source, match[1]);
  }
}
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const markup = html.replace(
    /(<script\b[^>]*>)[\s\S]*?<\/script>/gi,
    "$1</script>",
  );
  for (const match of markup.matchAll(/\s(href|src|poster)="([^"<>]+)"/g))
    checkReference(page, match[2], match[1] === "href");
  for (const match of markup.matchAll(/\ssrcset="([^"<>]+)"/g)) {
    if (match[1].startsWith("data:")) continue;
    for (const candidate of match[1].split(","))
      checkReference(page, candidate.trim().split(/\s+/)[0]);
  }
  for (const match of markup.matchAll(/<meta\b[^>]*>/g)) {
    if (
      /\b(?:property|name)="(?:og:image(?::url|:secure_url)?|twitter:image(?::src)?)"/.test(
        match[0],
      )
    ) {
      const content = match[0].match(/\scontent="([^"]+)"/);
      if (content) checkReference(page, content[1]);
    }
  }
  checkCss(page, markup);
  for (const match of html.matchAll(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    try {
      JSON.parse(match[1]);
    } catch {
      problems.push(`${page}: invalid JSON-LD`);
    }
  }
  if (/<main\b/.test(html) && !/<h1\b/.test(html))
    problems.push(`${page}: missing H1`);
}
for (const css of files.filter((file) => file.endsWith(".css")))
  checkCss(css, readFileSync(css, "utf8"));
const archive = readFileSync(join(root, "projects/index.html"), "utf8");
const count = (archive.match(/class="project-card"/g) || []).length;
const expectedCount = JSON.parse(
  readFileSync("src/data/projectsArchive.json", "utf8"),
).projects.length;
if (count !== expectedCount)
  problems.push(`Expected ${expectedCount} archive records, got ${count}`);
const titles = (archive.match(/<h2\b[^>]*>/g) || []).length;
if (titles < expectedCount)
  problems.push(`Missing archive project titles: ${titles} H2 elements`);
if (!/noindex/.test(readFileSync(join(root, "404.html"), "utf8")))
  problems.push("404 must be noindex");
const tools = JSON.parse(readFileSync("src/data/toolCatalog.json", "utf8"));
const about = readFileSync(join(root, "about/index.html"), "utf8");
const escaped = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
// Match the heading content regardless of its component class or Astro attributes.
const toolHeadings = new Set(
  Array.from(about.matchAll(/<h3\b[^>]*>([^<]*)<\/h3>/g), (match) => match[1]),
);
for (const tool of Object.values(tools))
  if (!toolHeadings.has(escaped(tool.name)))
    problems.push(`Missing tool heading: ${tool.name}`);
console.log(
  `${pages.length} HTML files, ${refs} local references (including anchors, srcsets and CSS URLs), JSON-LD, archive record/title parity and 404 indexing checked. ${problems.length} failures. ${external.size} external URLs found (not network-verified).`,
);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
}
