# Portfolio QA — version 1.4.0

## Data, assets and formatting

- All 14 data files retained, including all 147 projects, seven case studies, six services and 56 tools.
- Data structure preserved. The only semantic JSON change is the requested shorter SEO career description; all other parsed original JSON values are unchanged. Editable files were reformatted, so they are not byte-identical to earlier releases.
- All 239 original public assets remain byte-identical. They are intentionally excluded from the source-only ZIP.
- Two-space Prettier check passes for all matched editable source, Astro templates, data, configuration, scripts and documentation. EditorConfig and VS Code settings match.
- Current JSON plus asset hash verification: 244 entries, zero differences. Original and current JSON hashes are distinguished in the migration manifest.

## Build and dependency checks

- Astro/TypeScript: 67 checked files; zero errors, warnings or hints.
- ESLint and production build pass.
- 23 built HTML files, 1018 local references, JSON-LD, archive title/record parity, tool headings and 404 indexing checks pass.
- 201 distinct local data asset paths checked; zero unexpected missing assets. Three screenshots were already absent from the supplied source and retain styled fallbacks.
- npm audit reports zero known vulnerabilities at verification time; this is not a security guarantee.
- No dependency changes were needed in this refinement pass. Prior upgrades and the TypeScript 6.0.3 compatibility hold are documented in dependency-versions.json.

## Browser and accessibility regression

- 20 routes × 1440/390/320px × light/dark = 120 route checks.
- Zero runtime errors, horizontal page overflows, rendered-image/dimension failures or automated accessibility failures.
- WCAG 2 A/AA and 2.1 A/AA scans cover every route at 390px in both themes.
- Open drawer and contact error state additionally have zero detected A/AA violations.
- Automated scans are not a complete accessibility certification.

## Latest requested refinements

- Home Process and Best fit for are removed; the large showcase is hidden. Personal hero card names Muhammad Ayoub. Compact solution cards omit pricing and expanded service information.
- About Delivery checklist and Project fit removed; Project fit appears on Services. Alternate About/Services surfaces reviewed at desktop and mobile sizes.
- Services Problems I solve and What you take away show one active item each; manual advancement retains single-item visibility.
- Skills marquee remains running on hover, verified through computed animation state and changing transform. Explicit pause/resume and reduced-motion/no-JavaScript fallbacks still pass.
- Final actions in compact/full services, specialist services, case studies and archive cards align within each equal-height desktop row, verified through measured action bottoms.
- FAQ on Home, FAQ and Contact: 24px top/bottom trigger padding, zero inherited heading margin and consistent 24px answer bottom padding. Native fallback spacing also normalized.
- Project-facing template branding/identifiers removed; obligatory third-party license notices retained.
- Individual screenshots visually inspected for personal hero (desktop/mobile/dark), compact Solutions, About backgrounds/career path, tools marquee, single-item Services panels, full Services at 320px, Project fit, FAQ and aligned archive actions.

## Existing interaction checks

- FAQ single-open/collapsible behavior and native no-JavaScript fallback pass.
- Testimonials on Home/About retain all records and manual arrow navigation.
- 147 unique project drawers: card/button opening, focus trap, close, Escape, focus return and filters pass.
- All 56 tools remain accessible, with static wrapping reduced-motion/no-JavaScript modes.
- Case screenshot panning and reduced-motion behavior pass.
- Back-to-top threshold, scrolling and keyboard-focus restoration pass.
- Contact required fields, invalid email/URL, provider errors, network errors, 15-second timeout, duplicate submission protection, preserved inputs and success reset pass with intercepted requests.
- No real mail was sent; provider ownership, activation and inbox delivery remain unverified.

## Delivery

Clean source-only ZIP includes source, scripts, configs, VS Code settings, documentation, license notices and machine-readable QA reports. It excludes public assets, dependencies, build output, generated types and screenshots.

Extract into a new empty folder, copy your existing public/ and optional .env, then run npm ci. Do not merge old source or dependencies. Source statistics, reviews, historical links and marketing claims were preserved rather than independently verified.

## 2026-12-26 — Portfolio update and QA (current run)

### Scope and restrictions

- The Astro source folder was writable and updated directly. Existing uncommitted edits were preserved.
- The sibling Next.js project was readable only. No source edits, synchronization, or new production build were possible there. Existing `next start` failed because `.next/prerender-manifest.json` is missing. A read-only preview of the previously generated HTML and static assets was used for limited visual comparison; it is not a production/runtime verification.
- The old Next.js 404 SCSS contains the hardcoded `#f6f6f7` / `#e9e9eb` gradient. The old Next source and metadata still need role correction. Seven shared data modules differ: `portfolio.json`, `projectLinkStatus.json`, `projectsArchive.ts`, `serviceNiches.ts`, `toolCatalog.json`, `toolCatalog.ts`, and `work.ts`. Astro also has assistant modules, service catalog/search pages, project logos, and legal data not present in Next's data directory. Shared case study details and archive JSON compare byte-identically. Do not blindly replace framework-specific components or types.

### Changes applied in Astro

- 404 now uses the complete shared header/footer and supports light, dark, and glass. Responsive SVG search illustration, subtle floating animation, pointer tilt for fine pointers, reduced-motion rules, recovery navigation, and noindex have been preserved/added. Unknown-page HTTP 404 confirmed.
- Primary role is Web Developer. Freelance SEO is described as additional practical experience; backend and AI are explicitly learning. Existing employer records, years, titles (except freelance positioning) and genuine project descriptions are retained. AI exploratory services remain available without claiming specialist experience. Updated profile, hero, About, career, toolbox, assistant intro, metadata and structured data.
- New linked one-page résumé PDF and social-sharing JPG use the Astro data and real portrait. The prior PDF remains unchanged because it could not be rendered/extracted in this environment. The new résumé is reconstructed from authoritative portfolio data, not a transcription of the old PDF. Print-layout preview visually checked; PDF header, one-page object and EOF verified; independent PDF rasterization unavailable.
- Fixed four TypeScript errors, accessible labels for case cards/scroll and project copy controls, plus the fixed project-copy control overlapping the assistant.

### QA results and methodology

- Astro production build passed. 46 HTML files / 2,561 local references, 245 distinct local data assets and 283 pre-new-asset integrity hashes passed prior to final asset wiring. Final outputs and updated counts below.
- 43 non-redirect HTML routes including the 404 × two viewports (1440/390) × three themes = 258 checks. Eighty-six light-mode screenshots; additional 404 theme captures. Mobile light and dark WCAG 2/2.1 A/AA automated scans. During rebuilding, 10 route requests transiently returned 404; all retested with correct status and no overflow. Six accessibility issue instances retested with zero violations. No runtime exceptions or broken visible images were observed during the initial audit. This is not a full WCAG certification.
- Next static preview: 18 generated route representations × two viewports = 36 screenshot checks, no detected horizontal overflow or broken complete images. Two expected pages (Projects and Case Studies listing) were unavailable as prerendered HTML. Redirect `/hire-me` is not a separately rated page. Static previews cannot validate current routing, dark mode, forms, network operations, performance or hydration. Next scores below are provisional visual estimates, not final QA ratings.
- Content freshness excluded from visual scoring. Scores consider first-viewport visual hierarchy, layout, consistency, navigation visibility, readability and responsive arrangement, using available screenshots and Astro's automated checks. No full Lighthouse benchmark or real mail delivery test conducted. Performance not assigned unsupported numerical measurements.

### Page-by-page design comparison (out of 10; Next provisional)

| Page | Astro | Next preview | Design observation |
|---|---:|---:|---|
| Home | 8.6 | 8.2 | Astro's quieter hierarchy and cohesive profile card; Next has a stronger accent but denser content. |
| About | 8.5 | 8.0 | Astro combines portrait and editorial spacing; Next's metric blocks appear more crowded. |
| Projects | 8.4 | Not available | Astro archive, search, filters and project cards. |
| Services | 8.3 | 8.0 | Astro clear pricing cards; Next's editorial sections are structured but denser. |
| Case Studies listing | 8.4 | Not available | Astro visible thumbnails and consistent cards. |
| Contact | 8.2 | 7.9 | Clear Astro form hierarchy; Next uses two prominent panels. |
| FAQ | 8.0 | No standalone route | Astro coherent accordion layout. |
| Privacy Policy | 8.0 | 7.7 | Astro section index and readable legal layout, Next a compact sidebar intro. |
| Terms and Conditions | 8.0 | 7.7 | Same legal-layout distinction. |
| 404 | 8.8 | 7.3 | Astro has integrated recovery art and full navigation; Next preview shows a simple link panel and the source has a hardcoded light gradient. |
| Case: Kingsre | 8.2 | 8.7 | Next more immediately displays project device mockups. |
| Case: Pagano Law | 8.2 | 8.7 | Same strength; Astro prioritizes context/result. |
| Case: Rejuvenated Knives | 8.2 | 8.7 | Same comparison. |
| Case: Serveekay | 8.2 | 8.7 | Same comparison. |
| Case: Studyly | 8.2 | 8.7 | Same comparison. |
| Case: Supplements Hub | 8.1 | 8.6 | Long heading occupies more of small screens. |
| Case: Weinberger Aesthetics | 8.2 | 8.7 | Next's thumbnail-led presentation is particularly effective. |
| Service: Bricks Builder | 8.2 | 8.0 | Astro clear quote panel, Next prominent related case links. |
| Service: Figma to Code | 8.2 | 8.0 | Shared template differences. |
| Service: WordPress Redesign | 8.2 | 8.0 | Shared template differences. |
| Service: Custom Web App | 8.2 | Not available | Astro clear pricing and service content. |
| Service: AI Features & Automation | 8.0 | Not available | Astro readable layout, quote panel. |
| Service: Website Redesign | 8.2 | Not available | Astro shared service layout. |
| Service: Speed Optimization | 8.2 | Not available | Astro shared service layout. |
| Service: E-commerce Setup | 8.2 | Not available | Astro shared service layout. |
| Service: Ongoing Support | 8.2 | Not available | Astro shared service layout. |
| Service: Business Website Design | 8.1 | Not available | Astro shared SEO landing template. |
| Service: Shopify Store Developer | 8.1 | Not available | Same template. |
| Service: Hire a Website Designer | 8.1 | Not available | Same template. |
| Service: Website Developer Near Me | 8.1 | Not available | Same template. |
| Service: Website Developer in Lahore | 8.1 | Not available | Same template. |
| Service: Website Developer in Pakistan | 8.1 | Not available | Same template. |
| Lab index | 6.5 | No equivalent | Intentionally utilitarian experiment directory. |
| Lab: Workspace | 7.0 | No equivalent | Clear demo, basic document layout. |
| Lab: Floating Screens | 7.1 | No equivalent | Visual demonstration, limited page chrome. |
| Lab: Scroll Story | 6.8 | No equivalent | Sparse mobile presentation. |
| Lab: Liquid Hero | 7.0 | No equivalent | Focused illustration. |
| Lab: Constellation | 7.3 | No equivalent | Responsive visual concept. |
| Lab: Extruded Name | 7.1 | No equivalent | Strong typographic experiment. |
| Lab: Website Anatomy | 7.3 | No equivalent | Helpful interaction and responsive controls. |
| Lab: Client Globe | 7.2 | No equivalent | Visual prototype. |
| Lab: Results Skyline | 7.1 | No equivalent | Demonstration layout. |
| Lab: Brick Assembly | 7.3 | No equivalent | Clear colored components. |

**Provisional recommendation:** Astro (main portfolio design ~8.3/10, excluding lab experiments) over the available Next static visual preview (~8.1/10 for available main pages). Astro has more consistent navigation and theme integration, while Next's device mockup-first case studies are a strong design pattern. No final cross-framework ranking can be certified until Next builds and runs in a writable workspace.
