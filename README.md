# AQBI Consulting

![AQBI Consulting: Automation, Quality, Business Intelligence](assets/social-preview.png)

**Business, in motion.**

AQBI Consulting helps businesses bring ideas to life and make everyday work simpler. We build websites and apps, put AI to practical use, improve software quality, and turn business data into useful insights.

**AQBI stands for Automation, Quality, and Business Intelligence.** Based in **Miami, Florida**, we work with clients worldwide, from independent business owners to growing teams.

[Visit our website](https://aqbiconsulting.com/) | [Explore our portfolio](https://aqbiconsulting.com/portfolio/)

> Migration target: **aqbiconsulting.com** (with the “i” in AQBI). The website design and visible wording are preserved. Applying these source changes does not itself complete DNS, HTTPS, or search-engine verification.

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

Media sources and usage notes are in [assets/media/CREDITS.md](assets/media/CREDITS.md). The train and photography are licensed stock, not DXC assets. The AQBI logo and workflow illustrations are original SVGs. Historical SUMO sketches remain in the repository but are not used by the public pages. The old `assets/favicon-sumo-mark.svg` filename now serves the AQBI icon so migrated icon references do not continue to show the old mark.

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

### Social and direct contact

Both public pages include a floating WhatsApp link, contact-section options, footer social links, and a WhatsApp alternative in the consultation dialog. The existing consultation form remains available. WhatsApp opens a prefilled draft; the visitor chooses whether to send it.

- WhatsApp Business: `+1 (754) 703-7991` — `https://wa.me/17547037991`
- Instagram: `https://www.instagram.com/aqbi_consulting/`
- Facebook: `https://www.facebook.com/profile.php?id=61592509304034`
- TikTok: `https://www.tiktok.com/@aqbi_consulting`

These owner-supplied profiles are also linked from the organization's structured data. The Facebook edit/tracking parameters and Instagram/TikTok language parameters are omitted. No social embeds or extra tracking scripts are loaded.

### Inquiry Form

Every consultation button, service card, and "Build something similar" button opens the same form. Buttons can pre-select an interest (website, mobile app, AI & automation, something else). The payload keeps all previous fields (`firstName`, `lastName`, `fullName`, `email`, `phone`, `message`, `projectDescription`, `attachments`, `source`, `pageUrl`, `interest`, `topic`). The chosen interest and starting point are also written at the top of `message`, so they show up in the existing email without backend changes.

### Preserved Integrations

- Google Ads base tag `AW-17948229197` on both public pages.
- Lead conversion `AW-17948229197/VZTvCKPwzogcEM38sO5C`, fired after a successful submission.
- Google Apps Script endpoint, attachment limits, and payload fields. Only a readable server response with `success: true` clears the form and records a conversion. Failed, timed-out, or unreadable responses preserve the visitor's details; there is no automatic resend.
- Canonical URLs, structured data, sitemap, and Google verification file.

The backend source uses AQBI branding and includes the visitor's phone, interest, and page URL. Notifications go to `lakviat@gmail.com`; Reply addresses the visitor. Attachments are saved to the existing Drive folder and linked in the email. Spreadsheet logging remains disabled (`SPREADSHEET_ID` is empty). The website does not send an automatic customer acknowledgment email.

#### Activate the Google Apps Script email handler

1. Sign in to [Google Apps Script](https://script.google.com/home) as the owner of the existing Sumo project, and rename that project to **AQBI Consulting** if desired. Renaming does not change its deployment URL or activate new code.
2. Replace the old handler code with the complete contents of `backend/consultation-handler.gs` and save. Keep only one copy of `CONFIG`, `doGet`, and `doPost` in the project. Keep the existing recipient and Drive folder; the deploying account must have permission to create files in that folder.
3. Choose **Deploy → Manage deployments**, select the existing Web app deployment, click **Edit** (pencil), then choose **Version → New version**. Set **Execute as → Me** and **Who has access → Anyone**, including visitors who are not signed in. Click **Deploy** and authorize the required Mail and Drive permissions. Google Sheets permissions may also be requested because the source includes optional logging. See [Google's web-app guide](https://developers.google.com/apps-script/guides/web) and [updating a deployment](https://developers.google.com/apps-script/concepts/deployments#edit_a_versioned_deployment).
4. Preserve the existing Web app URL ending in `/exec`. If Google requires a new deployment to change access, use **Deploy → New deployment → Web app** with the same settings, then replace `data-endpoint` in both `index.html` and `portfolio/index.html` with that new `/exec` URL. Do not use the `/dev` test URL.
5. Open the `/exec` URL in an incognito/private window while signed out. The new handler should show JSON containing `service: "AQBI Consulting inquiries"`, `version: "2026-12-01"`, and `message: "Endpoint is reachable. No email has been sent."` This only checks public reachability. An access-denied or sign-in screen means public access still needs correction. `Script function not found: doGet` means the old handler/version is still deployed.
6. Submit one clearly labeled test through the actual website, using your own contact email and no attachment first. Confirm **New Inquiry: [test name] | AQBI Consulting** arrives at `lakviat@gmail.com` (check Spam), includes the correct phone and source, and has the visitor's address as Reply-To. This is a real email and a confirmed submission records the site's existing Google Ads conversion. Then test a small attachment and confirm its Drive link opens for the owner. Keep uploaded files private; public folder sharing is not required.
7. For failures, inspect **Executions** in Apps Script. The handler catches delivery errors and returns `success: false`, so inspect execution logs as well as the status. Browser confirmation means the handler accepted the request after the mail call; the inbox receipt is the delivery check.

Editing or pushing this repository does not publish Google Apps Script. Until the owner deploys and tests the handler, email delivery remains unverified. The website preserves entered details and offers WhatsApp when it cannot confirm acceptance.

The site does not include a Meta Pixel. If you're running Instagram ads, adding the Meta Pixel (and a `Lead` event alongside the Google conversion) will let Meta optimize for form submissions. That needs the Pixel ID from Meta Events Manager.

### Deployment

Publish the repository root from `main` using the existing GitHub Pages configuration: **Deploy from a branch → main → / (root)**. GitHub Pages performs the deployment; `.github/workflows/search-discovery.yml` runs the checks and post-deployment search notifications. This is a build-free static site, so no package installation, framework build, or separate deployment workflow is needed. Both HTML files use the same versioned CSS and JavaScript URLs (`?v=…`); update them together when changing shared assets.

### Domain Migration

The target is **https://aqbiconsulting.com/**. Do not use `aqbconsulting.com` (without the “i”); it is a different domain. The migration updates both pages' canonical, Open Graph and Twitter image URLs, all JSON-LD identifiers and URLs, `CNAME`, sitemap, robots sitemap URL, inquiry source fallbacks, and IndexNow expectations. The legacy organization alias `SUMO AI Solutions` remains. No visible site wording, browser titles, styles, images, videos, form destinations, or tracking IDs change.

#### Verified starting state (November 30, 2026)

- Repository: `lakviat/sumo_ai_solutions`; GitHub Pages publishes `main` from `/` and currently uses `sumoaisolutions.com`.
- `aqbiconsulting.com` uses GoDaddy nameservers `ns13.domaincontrol.com` and `ns14.domaincontrol.com`.
- Its apex currently resolves to GoDaddy parking addresses `15.197.148.33` and `3.33.130.190`; `www` currently aliases `aqbiconsulting.com`.
- These are starting observations, not confirmation of the completed migration. Domain ownership checks, DNS cutover, HTTPS issuance, redirects, and search indexing must be completed separately.

#### 1. Verify the domain in GitHub

1. Sign into GitHub as `lakviat` and open [account Settings → Pages](https://github.com/settings/pages). This is the account settings page, not repository settings.
2. Choose **Add a domain**, enter `aqbiconsulting.com`, and copy the TXT verification value GitHub generates.
3. In GoDaddy, open **Domain Portfolio → aqbiconsulting.com → DNS → DNS Records → Add New Record**. Add **TXT**, Name **`_github-pages-challenge-lakviat`**, Value **the exact value from GitHub**, TTL **1 Hour**. Use GitHub's displayed record name if it differs; GoDaddy appends `.aqbiconsulting.com` to the Name field.
4. Return to GitHub and choose **Verify** after the TXT record propagates. Keep the TXT record afterward. No token is supplied in this repository because GitHub generates it for the account.

Reference: [GitHub domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).

#### 2. Activate the prepared repository changes

1. Merge the migration branch into `main` when ready to switch domains. Changing `CNAME` moves the live Pages site's domain, so coordinate this with the following DNS step and old-domain redirects.
2. Open [repository Settings → Pages](https://github.com/lakviat/sumo_ai_solutions/settings/pages).
3. Keep **Source: Deploy from a branch**, **Branch: main**, **Folder: / (root)**.
4. Set or confirm **Custom domain: `aqbiconsulting.com`** and select **Save**. The root `CNAME` must contain exactly that hostname, without `https://`, `www`, a slash, or a path. Confirm the setting before pointing DNS to GitHub.
5. Wait for the **pages build and deployment** workflow to succeed. The **Search discovery** notification may fail until the new domain resolves correctly; rerun it after DNS and HTTPS work.

#### 3. Replace the parked GoDaddy records

On the **DNS Records** screen in the supplied screenshots, edit the **A / @ / Parked** row to the first address below. Use **Add New Record** for the remaining three A records. Edit the existing **CNAME / www** row to the value below; do not add a second `www` record.

| Type | Name | Value / Data | TTL |
| --- | --- | --- | --- |
| A | @ | 185.199.108.153 | 1 Hour |
| A | @ | 185.199.109.153 | 1 Hour |
| A | @ | 185.199.110.153 | 1 Hour |
| A | @ | 185.199.111.153 | 1 Hour |
| CNAME | www | lakviat.github.io | 1 Hour |

Use only `lakviat.github.io` for `www`: no `https://`, trailing path, or `sumo_ai_solutions`. Remove any remaining parked or conflicting apex A/AAAA records. The initial check found no apex AAAA records; IPv6 records are optional. Keep **NS**, **SOA**, **`_domainconnect`**, **`_dmarc`**, verification TXT records, and any email records. Do not change nameservers or add domain forwarding for the new domain.

Save all changes. GoDaddy says changes commonly take effect within an hour but can take up to 48 hours globally. GitHub will redirect `www.aqbiconsulting.com` to the configured apex domain once both are configured.

References: [GitHub custom-domain DNS values](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), [GoDaddy A records](https://www.godaddy.com/help/add-an-a-record-19238), [GoDaddy CNAME records](https://www.godaddy.com/help/add-a-cname-record-19236).

#### 4. Finish HTTPS and verify the live site

Return to repository **Settings → Pages**, confirm the DNS check succeeds, wait for certificate provisioning, then enable **Enforce HTTPS**. GitHub notes this option can take up to 24 hours to become available. Check that:

- `https://aqbiconsulting.com/` and `https://aqbiconsulting.com/portfolio/` return the expected pages over valid HTTPS.
- `https://www.aqbiconsulting.com/` redirects to the apex; HTTP URLs redirect to HTTPS.
- Page source contains the new canonical and OG URLs, and the social preview image loads.
- `/robots.txt`, `/sitemap.xml`, `/indexnow-key.txt`, and `/googlebb0f81e2e8e23f9a.html` are reachable.
- The portfolio, media, navigation, and consultation form work. A real form submission sends a business inquiry and records an ad conversion; use a mock for automated testing.

In [Actions → Search discovery](https://github.com/lakviat/sumo_ai_solutions/actions/workflows/search-discovery.yml), run the workflow on **main** after HTTPS is ready. A successful IndexNow submission is a receipt, not proof of indexing.

#### 5. Transfer search discovery and old URLs

1. Open [Google Search Console](https://search.google.com/search-console/), choose **Add property → Domain**, and enter **`aqbiconsulting.com`** without a URL prefix.
2. Copy Google's generated TXT value into GoDaddy: **Type TXT**, **Name @**, **Value `google-site-verification=…` exactly as Google provides**, **TTL 1 Hour**. Keep other TXT records. Return to Search Console and choose **Verify**. This token is separate from GitHub's TXT token.
3. Once the site is live, open **Sitemaps** and submit **`https://aqbiconsulting.com/sitemap.xml`**.
4. Use **URL inspection → Test live URL → Request indexing** for the homepage and `/portfolio/`. Check Page indexing and Google's selected canonical after recrawling. Retain the existing HTML verification file; its presence alone does not verify the new Domain property.
5. Verify or import the new property in [Bing Webmaster Tools](https://www.bing.com/webmasters/), submit the same sitemap, and inspect both pages.
6. Keep ownership of `sumoaisolutions.com` and arrange permanent **301/308 redirects** for the apex and `www`, HTTP and HTTPS, preserving each path and query string. For example, the old `/portfolio/` must go to the new `/portfolio/`, not the homepage. GitHub Pages supports one custom domain plus its `www` counterpart; changing `CNAME` does not create redirects from a second custom domain. Use an old-domain host or redirect service that supports HTTPS and path preservation, and test its responses. DNS aliases alone do not provide HTTP redirects.
7. After verifying both old and new Search Console properties and testing redirects, open the old property's **Settings → Change of Address**, select the new property, and complete Google's checks. Google's Change of Address tool treats `www` as a separate subdomain; verify and migrate old subdomain variants as instructed in [its documentation](https://support.google.com/webmasters/answer/9370220). Keep redirects for at least a year, preferably longer. Update genuine social profiles, advertising destination URLs, and external business links separately.

References: [Google ownership verification](https://support.google.com/webmasters/answer/9008080), [Google site-move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

#### Backend source reporting

The frontend reports the actual page hostname, so inquiries from the new domain already carry the new source. The backend file's fallback is also updated. To apply it to the hosted Google Apps Script, copy `backend/consultation-handler.gs` into the existing Apps Script project, then choose **Deploy → Manage deployments → Edit → New version → Deploy** for the existing web-app deployment. Keep the existing deployment URL. Editing this repository does not update the separately hosted Apps Script deployment.

### Search and AI Discoverability

#### Search logo and site name

Both pages advertise the existing AQBI icon as a 96×96 PNG, an SVG for compatible browsers, a multi-size `/favicon.ico`, and a 180×180 Apple touch icon. These are exports of `assets/brand/aqbi-icon.svg`, with stable URLs. The organization's structured data points to a 564×200 PNG export of the website's AQBI logo. The existing social-preview image already uses AQBI branding. None of these exports redesigns the visible website.

The `WebSite` name is **AQBI Consulting**, with **AQBI** as its shorter alternative. The organization's historical `SUMO AI Solutions` alias remains to connect the business's old and new identities; it is not the preferred site name. Google chooses displayed names and favicons automatically. Its [favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search) lists PNG and ICO as supported formats and recommends stable, crawlable icon URLs; [site-name guidance](https://developers.google.com/search/docs/appearance/site-names) describes the `WebSite` preference.

A December 1, 2026 public check found that the old Sumo domain's apex and `www`, over both HTTP and HTTPS, returned GitHub Pages **404 Site not found**, rather than redirecting. An old Sumo result and icon can remain in Google's index while the migration is incomplete. Updating the new site's files alone cannot create an old-domain redirect. Arrange permanent redirects to the matching AQBI URLs, verify both domains in Google Search Console, and only then submit **Settings → Change of Address** from the old property. See the migration instructions above. A signed-in Search Console verification or Google indexing outcome has not been confirmed by these code changes.

After deployment, use the AQBI property in [Google Search Console](https://search.google.com/search-console) to inspect `https://aqbiconsulting.com/`, choose **Test live URL → Request indexing**, and submit `https://aqbiconsulting.com/sitemap.xml` under **Sitemaps**. Google must recrawl and process the homepage and icon before the result can update; its favicon guide allows several days to several weeks. The search-location line (for example, Hallandale Beach) above results is the searcher's location setting and is separate from the website's published business location. No new business address has been added.

#### Crawlable content and ownership

The canonical site is **https://aqbiconsulting.com/**. The pages contain their text, metadata, and JSON-LD in the delivered HTML, without requiring JavaScript. `robots.txt` allows all crawlers, including Googlebot, bingbot, OpenAI's OAI-SearchBot, and other AI search crawlers. Keep public pages crawlable and snippets enabled; a crawler permission is not proof of indexing.

Titles, visible descriptions, and linked `Organization`, `WebSite`, `WebPage`, `Service`, and portfolio data describe the same business and content. Do not invent business addresses, reviews, or external `sameAs` profiles. Keyword tags are retained as brief service summaries, not a discovery mechanism: [Google does not use the keywords meta tag for indexing or ranking](https://developers.google.com/search/docs/crawling-indexing/special-tags#unsupported).

**Owner setup is still required.** A verification file, sitemap, or successful HTTP response alone does not confirm that a search engine has indexed the site.

| Platform | Required owner action |
| --- | --- |
| [Google Search Console](https://search.google.com/search-console/) | Add or open the exact `https://aqbiconsulting.com/` URL-prefix property, or verify the domain property through DNS. Preserve the existing Google verification HTML file. Submit `https://aqbiconsulting.com/sitemap.xml`, inspect both canonical page URLs, run the live test, and request indexing. Review Page indexing, Google's selected canonical, Manual actions, and Security issues for any reported exclusion. |
| [Bing Webmaster Tools](https://www.bing.com/webmasters/) | Verify the domain, or import an already verified Search Console property. Submit the same sitemap and inspect both URLs. Bing indexing also supports discovery in Microsoft search experiences; it does not guarantee a Copilot citation. |
| Business profiles and references | Link the canonical domain from genuine business/social profiles and relevant client credits where agreed. Keep the company name and location consistent. Only create a Google Business Profile or Bing Places listing if the business meets that platform's eligibility rules; do not invent a public office address. |
| AI search | Keep search crawlers allowed and useful business information visible. [Google AI Overviews and AI Mode use ordinary SEO requirements](https://developers.google.com/search/docs/appearance/ai-features), not a special AI text file or special schema. [OAI-SearchBot controls OpenAI search crawling](https://developers.openai.com/api/docs/bots); GPTBot training permissions are a separate setting. |

Use Search Console's Performance report to monitor impressions and clicks for the brand queries `aqbi consulting` and `sumo ai solutions`. A public search result or `site:` query is not a complete indexing report. Recrawling can take days or longer, and neither rankings nor inclusion in any search engine or AI answer can be guaranteed.

**IndexNow notifications**

The `Search discovery` workflow checks pull requests and pushes to `main`. After a successful GitHub Pages `page_build` event in `lakviat/sumo_ai_solutions`, it checks the deployed ownership file and submits the sitemap's canonical URLs to [IndexNow](https://www.indexnow.org/documentation). Notifications are disabled for forks and pull requests. GitHub Actions must be enabled in the upstream repository.

`indexnow-key.txt` is a deliberately public ownership challenge, not an account credential. Keep it deployed at the root and do not rotate it on every run. Notifications help Bing and other participating engines discover updates; they do not submit URLs to Google or guarantee indexing. HTTP 202 means ownership verification is still pending, not that indexing succeeded. Missing or mismatched deployed keys and API failures fail the workflow visibly.

After deployment, the workflow can also be run manually from GitHub Actions on `main`. Manual runs on other branches perform checks only and do not send IndexNow notifications. To send a notification locally with Node.js 24 or newer:

```sh
node scripts/submit-indexnow.cjs
```

When public content changes, update the corresponding sitemap `lastmod` to the actual modification date, never a future date or an automatically refreshed daily timestamp. Add new canonical pages to the sitemap and link them from existing pages.

## Start a Conversation

Use **Book a consultation** on [aqbiconsulting.com](https://aqbiconsulting.com/). Tell us what you're building, what needs improving, or where you could use a hand.
