# AQBI Consulting

![AQBI Consulting: Automation, Quality, Business Intelligence](assets/social-preview.png)

**Business, in motion.**

AQBI Consulting helps businesses bring ideas to life and make everyday work simpler. We build websites and apps, put AI to practical use, improve software quality, and turn business data into useful insights.

**AQBI stands for Automation, Quality, and Business Intelligence.** Based in **Miami, Florida**, we work with clients worldwide, from independent business owners to growing teams.

[Visit our website](https://sumoaisolutions.com/) | [Explore our portfolio](https://sumoaisolutions.com/portfolio/)

> We are rebranding from SUMO AI Solutions. The current domain remains in use until the new AQBI domain is ready.

## What We Do

| Service | How we help |
| --- | --- |
| **Website design & web applications** | Business websites, landing pages, online stores, booking and quote tools, redesigns, and custom web apps. |
| **Mobile app development** | iPhone and Android apps for customers, internal teams, and new product ideas. |
| **Software quality & testing** | Practical quality assurance and testing to find problems early and improve reliability. |
| **AI business integration** | AI assistants, customer support tools, and useful AI features that fit real workflows. |
| **Business automation** | Connect business tools, automate follow-ups, reduce repetitive tasks, and improve efficiency. |
| **Business intelligence** | Clear dashboards, reporting, and insights to help teams make informed decisions. |
| **IT consulting & support** | Straightforward advice, implementation support, troubleshooting, and hands-on technical help. |
| **IT recruiting & talent** | Help defining technical roles and finding developers and IT specialists. |

## How We Work

1. **Talk it through.** Tell us about your idea or what is getting in the way. No technical brief needed.
2. **Make a plan.** Agree on scope, price, and timing before work starts.
3. **Bring it to life.** Review progress along the way; we build, test, and help you launch.

## The Website

A light, image-led presentation with a centered AQBI wordmark, a full-width moving train hero, frosted panels with clean AQBI wordmarks for the three business pillars, and restrained navy, cobalt, and teal accents. The reference informs the visual structure, while the logo, copy, illustrations, and licensed media belong to this implementation.

- **Responsive navigation:** centered branding on desktop; a compact, keyboard-accessible menu on phones.
- **Native hero motion:** silent, looping video with a visible pause control, a smaller mobile file, and a static poster fallback.
- **Image zoom:** slow hover zooms on desktop and gentle image drift on touch devices.
- **Services:** eight clickable offerings that open the same consultation form with the topic selected.
- **Portfolio:** a separate page with filters, local screenshot previews in a dialog, live-site links, and consultation buttons. Project thumbnails are not loaded on the homepage.
- **Accessibility:** reduced-motion and data-saver support, keyboard focus management, and no background interactions while a dialog is open.

The main hero button uses a single continuous infinity mark. The service panels use photography, including a business analytics scene, instead of abstract diagrams.

The video pauses outside the viewport and in hidden tabs. Reduced-motion and data-saver visitors see the poster by default and can explicitly choose to play. Mobile autoplay also depends on browser and battery-saving settings. No decorative 3D runtime, iframe previews, external fonts, or animation framework is required.

### Portfolio projects

| Project | Type | Live link |
| --- | --- | --- |
| The Fridge Repair | Home services, South Florida | https://www.thefridgerepair.com/ |
| Grill on Wheel | Restaurant, Hallandale Beach | https://lakviat.github.io/greelonwheel/ |
| Imperial Towers | Real estate (website concept) | https://lakviat.github.io/imperial_towers/ |
| Chi Cleaning Co. | Home services, Chicago | https://lakviat.github.io/chicago_cleaning_services-/ |
| Fast Image Converter | Web app | https://convertjpgs.com/ |
| JSON Diff | Web app | https://www.jsondiff.info/ |

Screenshots in `assets/portfolio/` were rendered from each project's own repository: `<id>.jpg` (desktop, 1200×750), `<id>-mobile.jpg` (390×844), and `<id>-full.jpg` (full page, loaded only when opening the preview dialog). Some third-party photos (such as stock images loaded from external hosts) don't appear in the renders, so a few full-page screenshots are cropped above those sections. Re-capture screenshots when a project's design changes. Check every live link before launching new ad campaigns.

## Website Setup

A build-free static website hosted on GitHub Pages. No application server or package installation is required.

| File | Purpose |
| --- | --- |
| `index.html` | Homepage, inquiry form, project preview dialog |
| `portfolio/index.html` | Project gallery with filters and previews |
| `style.css` | Shared design, responsive layouts, dialogs, reduced-motion rules |
| `script.js` | Mobile navigation, native video controls, filters, dialogs, scroll reveals, form submission, conversion event |
| `assets/brand/` | Original AQBI wordmarks and favicon |
| `assets/media/` | Optimized train video, posters, photography, illustrations, and license credits |
| `assets/icons.svg` | Shared icon sprite |
| `assets/portfolio/` | Project screenshots (desktop, mobile, full page) |
| `assets/fonts/` | Self-hosted Manrope and Syncopate fonts with their respective licenses |
| `assets/social-preview.png` | Social sharing image; editable SVG source sits alongside it |
| `backend/consultation-handler.gs` | Google Apps Script backend for the inquiry form |
| `sitemap.xml`, `robots.txt` | Search-engine discovery |
| `indexnow-key.txt` | Public IndexNow domain-ownership challenge, not a secret |
| `scripts/submit-indexnow.cjs` | Notify participating search engines after the ownership file is live |
| `.github/workflows/search-discovery.yml` | Site checks and post-deployment IndexNow notifications |
| `CNAME` | Custom domain |
| `googlebb0f81e2e8e23f9a.html` | Google site verification |
| `tests/*.test.cjs` | Dependency-free structure, integration, and search-discovery checks |

### Brand

Off-white surfaces, dark ink typography, restrained glass panels, and a navy-to-cobalt-to-teal ribbon identity inspired by the supplied AQBI sketches. Manrope handles body copy; Syncopate supplies wide editorial headings. All font files are self-hosted.

Media sources and usage notes are in [assets/media/CREDITS.md](assets/media/CREDITS.md). The train and photography are licensed stock, not DXC assets. The AQBI logo and workflow illustrations are original SVGs. Historical SUMO sketches remain in the repository but are not used by the public pages.

### Local Preview

From the repository root:

```sh
python3 -m http.server 9090
```

Open [the homepage](http://localhost:9090/) or [the portfolio](http://localhost:9090/portfolio/).

### Checks

```sh
node --check script.js
node --check scripts/submit-indexnow.cjs
node --test tests/*.test.cjs
```

Also review desktop and mobile layouts, keyboard navigation, reduced-motion mode, every consultation trigger, and every portfolio preview. Test the form with a mocked endpoint to avoid sending test emails or recording artificial ad conversions.

### Inquiry Form

Every consultation button, service card, and "Build something similar" button opens the same form. Buttons can pre-select an interest (website, mobile app, AI & automation, something else). The payload keeps all previous fields (`firstName`, `lastName`, `fullName`, `email`, `phone`, `message`, `projectDescription`, `attachments`, `source`, `pageUrl`, `interest`, `topic`). The chosen interest and starting point are also written at the top of `message`, so they show up in the existing email without backend changes.

### Preserved Integrations

- Google Ads base tag `AW-17948229197` on both public pages.
- Lead conversion `AW-17948229197/VZTvCKPwzogcEM38sO5C`, fired after a successful submission.
- Google Apps Script endpoint, attachment limits, and submission flow.
- Canonical URLs, structured data, sitemap, and Google verification file.

The backend source now uses AQBI branding in notification emails. To update email branding in the **deployed** Google Apps Script, copy the updated `backend/consultation-handler.gs` into the existing project and publish a new version of its existing deployment. The endpoint, recipient, Drive folder, attachment limits, and payload are unchanged; the current deployment remains usable.

The site does not include a Meta Pixel. If you're running Instagram ads, adding the Meta Pixel (and a `Lead` event alongside the Google conversion) will let Meta optimize for form submissions. That needs the Pixel ID from Meta Events Manager.

### Deployment

Publish the repository root from `main` using the existing GitHub Pages configuration. Both HTML files use the same versioned CSS and JavaScript URLs (`?v=…`); update them together when changing shared assets.

### Domain Migration

Do not change `CNAME` until the new domain and its DNS are ready. At migration, update canonical and sharing URLs, JSON-LD identifiers, the sitemap, robots sitemap URL, backend source reporting, IndexNow verification, and search-engine properties together. Arrange permanent redirects from the old domain with a host that supports them. Keep the previous brand as an alternate organization name during the transition.

### Search and AI Discoverability

The canonical site is **https://sumoaisolutions.com/**. The pages contain their text, metadata, and JSON-LD in the delivered HTML, without requiring JavaScript. `robots.txt` allows all crawlers, including Googlebot, bingbot, OpenAI's OAI-SearchBot, and other AI search crawlers. Keep public pages crawlable and snippets enabled; a crawler permission is not proof of indexing.

Titles, visible descriptions, and linked `Organization`, `WebSite`, `WebPage`, `Service`, and portfolio data describe the same business and content. Do not invent business addresses, reviews, or external `sameAs` profiles. Keyword tags are retained as brief service summaries, not a discovery mechanism: [Google does not use the keywords meta tag for indexing or ranking](https://developers.google.com/search/docs/crawling-indexing/special-tags#unsupported).

**Owner setup is still required.** A verification file, sitemap, or successful HTTP response alone does not confirm that a search engine has indexed the site.

| Platform | Required owner action |
| --- | --- |
| [Google Search Console](https://search.google.com/search-console/) | Add or open the exact `https://sumoaisolutions.com/` URL-prefix property, or verify the domain property through DNS. Preserve the existing Google verification HTML file. Submit `https://sumoaisolutions.com/sitemap.xml`, inspect both canonical page URLs, run the live test, and request indexing. Review Page indexing, Google's selected canonical, Manual actions, and Security issues for any reported exclusion. |
| [Bing Webmaster Tools](https://www.bing.com/webmasters/) | Verify the domain, or import an already verified Search Console property. Submit the same sitemap and inspect both URLs. Bing indexing also supports discovery in Microsoft search experiences; it does not guarantee a Copilot citation. |
| Business profiles and references | Link the canonical domain from genuine business/social profiles and relevant client credits where agreed. Keep the company name and location consistent. Only create a Google Business Profile or Bing Places listing if the business meets that platform's eligibility rules; do not invent a public office address. |
| AI search | Keep search crawlers allowed and useful business information visible. [Google AI Overviews and AI Mode use ordinary SEO requirements](https://developers.google.com/search/docs/appearance/ai-features), not a special AI text file or special schema. [OAI-SearchBot controls OpenAI search crawling](https://developers.openai.com/api/docs/bots); GPTBot training permissions are a separate setting. |

Use Search Console's Performance report to monitor impressions and clicks for the brand queries `aqbi consulting` and `sumo ai solutions`. A public search result or `site:` query is not a complete indexing report. Recrawling can take days or longer, and neither rankings nor inclusion in any search engine or AI answer can be guaranteed.

**IndexNow notifications**

The `Search discovery` workflow checks pull requests and pushes to `main`. After a successful GitHub Pages `page_build` event in `lakviat/sumo_ai_solutions`, it checks the deployed ownership file and submits the sitemap's canonical URLs to [IndexNow](https://www.indexnow.org/documentation). Notifications are disabled for forks and pull requests. GitHub Actions must be enabled in the upstream repository.

`indexnow-key.txt` is a deliberately public ownership challenge, not an account credential. Keep it deployed at the root and do not rotate it on every run. Notifications help Bing and other participating engines discover updates; they do not submit URLs to Google or guarantee indexing. HTTP 202 means ownership verification is still pending, not that indexing succeeded. Missing or mismatched deployed keys and API failures fail the workflow visibly.

After deployment, the workflow can also be run manually from GitHub Actions. To send a notification locally with Node.js 24 or newer:

```sh
node scripts/submit-indexnow.cjs
```

When public content changes, update the corresponding sitemap `lastmod` to the actual modification date, never a future date or an automatically refreshed daily timestamp. Add new canonical pages to the sitemap and link them from existing pages.

## Start a Conversation

Use **Book a consultation** on [sumoaisolutions.com](https://sumoaisolutions.com/). Tell us what you're building, what needs improving, or where you could use a hand.
