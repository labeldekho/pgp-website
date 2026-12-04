# Pedda Govinda Palli website design and build plan

Build a fast, Telugu-first village website where residents can find notices, events and important contacts. Give families living elsewhere access to village stories and photos, and give visitors a clear route to directions and places. Volunteers maintain the site from a phone using Google Sheets, Drive and Forms.

[Spec.txt](Spec.txt) defines the original scope and acceptance criteria. [CLAUDE.txt](CLAUDE.txt) summarizes its constraints. The layouts, visual system and proposed resolutions below are the development handoff. Review changes to the publishing and backup design with the technical owner in Phase 0.

## Content review

The draft identifies the main audiences, ten sections, content tables and volunteer workflows. Lead with announcements, events and contacts on the home page. History, places and the gallery can tell the village's story in their own sections.

| Finding | Development decision |
|---|---|
| The repository contains the specification and its summary. Village copy, location details, approved contacts and photos still need to be supplied. | Build with clearly labeled samples in development. Keep the production shell unpublished or show honest empty states until approved content arrives. |
| `CLAUDE.txt` refers to `SPEC.md`, but the file is `Spec.txt`. The local folder is `ppg-website`, while the spec proposes `pgp-website` for GitHub. | Use the actual filenames and confirm the repository slug in Phase 0. Treat all route examples below as relative to the chosen Pages base path. |
| The phone workflow depends on a custom Sheets menu. The same design places a GitHub credential in a Sheet-bound script. | Make a restricted editor Google Form the phone publishing control. Keep the credential in an admin-controlled Apps Script project. Google documents that Sheet editors can edit bound scripts and that script-assigned Sheet drawings only work in a browser. [Bound script access](https://developers.google.com/apps-script/guides/bound) · [Custom menus and drawings](https://developers.google.com/apps-script/guides/menus) |
| The draft pairs a read-only content fetch with log writes and proposes full CSV backups in a branch of the Pages repository. | Use distinct read and log-writer credentials. Put resident submissions in a reviewer-only spreadsheet and backups in restricted Drive storage. GitHub Pages on GitHub Free uses a public repository. [Sheets authorization scopes](https://developers.google.com/workspace/sheets/api/scopes) · [GitHub Pages availability](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) |
| The About page calls for a Google Maps embed and the architecture calls for no Google requests while browsing. | Put a directions link alongside a readable address. Open Google Maps when the visitor chooses the link. |
| Detail pages need durable links, but the event and announcement tables have no permanent IDs. Album names also serve as implicit keys. | Add immutable IDs to events and announcements and an album ID shared by its photo rows. Keep links valid through title edits, translations and row sorting. |

## Navigation and page layouts

Every route in the table has a Telugu version under `/te/` and an English version under `/en/`. Serve the Telugu home at the site root so it works without JavaScript. Use `/te/` as its canonical URL and honor a saved explicit language choice when entering through the root. Direct links always show the language in the URL. The language switch links to the equivalent page, including detail pages and gallery albums, using the same content ID.

The village name links home. Expose Announcements, Events, Directory and About in primary navigation on desktop and in a keyboard-accessible menu on phones. Keep the language switch visible when the mobile menu is closed. The full menu and footer link to all ten sections. Show the optional emergency notice directly above the header on every page. Use a short message, timestamp and review or expiry date. The footer carries Contact, a localized last-published time and a WhatsApp share link.

| Page and path | Layout from top to bottom | Source |
|---|---|---|
| Home · `/` | Village name, optional tagline and approved photo → Important contacts, Directions and Gallery links → up to three active announcements → up to three upcoming or ongoing events → footer | `settings`, `announcements`, `events` |
| About the village · `/about/` | Village introduction → History → location and approved facts → How to reach with address and directions | `pages`, `settings` |
| Temples & places · `/places/` | Cards with photo, name, short description, published timings and a directions link. Group by type when the collection warrants it. | `places` |
| Festivals & events · `/events/` | Upcoming and ongoing events in date order → Past events, newest first. Each event links to `/events/{id}/` with details and an add-to-calendar action. | `events` |
| Announcements · `/announcements/` | Pinned, active notices first → remaining notices, newest first. Show date and category as text. Each notice links to `/announcements/{id}/`. | `announcements` |
| Directory · `/directory/` | Important contacts first → grouped village services. Each entry shows the verified name, role, hours, address and a tap-to-call action where supplied. | `directory` |
| Government schemes · `/schemes/` | Scheme name → eligibility → where to apply → official source link and last-reviewed date if supplied. Verify scheme details with the official source before publishing. | `schemes` |
| Gallery · `/gallery/` | Album cards with cover, title and date. Each `/gallery/{album_id}/` page shows a thumbnail grid with captions and links to full images. | `gallery`, Drive |
| People & pride · `/people/` | Approved profiles or stories with name, title, consented portrait where available, and readable story text. | `people`, Drive |
| Contact & share news · `/contact/` | Office details → directions → link to the resident Google Form with a short explanation of editorial review. | `settings` |

### Home page wireframe

```text
Phone                              Desktop
┌─────────────────────────┐        ┌──────────────────────────────────────────────────┐
│ Emergency notice, if set│        │ Emergency notice, if set                         │
│ Village name  EN  Menu  │        │ Village name  Announcements Events Directory  EN │
├─────────────────────────┤        ├─────────────────────────┬────────────────────────┤
│ Village name            │        │ Village name / tagline  │ Village photograph     │
│ Optional tagline        │        ├─────────────────────────┴────────────────────────┤
│ Village photograph      │        │ Important contacts    Directions      Gallery    │
├─────────────────────────┤        ├─────────────────────────┬────────────────────────┤
│ Important contacts      │        │ Latest announcements    │ Upcoming events        │
│ Directions · Gallery    │        │ List + View all         │ List + View all        │
│ Latest announcements    │        ├─────────────────────────┴────────────────────────┤
│ Upcoming events         │        │ Footer                                           │
│ Footer                  │        └──────────────────────────────────────────────────┘
└─────────────────────────┘
```

The wireframe uses English labels to show placement. Use Telugu labels on Telugu routes and offer English from the header on every page. Keep the photo short on mobile so contacts and notices appear early. When the photo is pending, let the name and quick links carry the hero. Hide unconfigured directions or office actions. Use a short localized empty state for notices, events and other listings with zero approved entries.

## Visual and interaction design

Use a warm off-white canvas and a single real village photograph when one is approved. A small kolam or rangoli line motif can appear in the header or on section rules after community review. Use a text wordmark while the village mark and official status are pending. Keep cards light, with thin borders and modest corner rounding.

| Role | Token | Use |
|---|---|---|
| Canvas and surfaces | `#FBF8F0` and `#FFFFFF` | Warm page background and white cards |
| Text | `#263129` | Main text, about 12.7:1 on the canvas |
| Secondary text | `#526158` | Dates and supporting details, about 6.2:1 on the canvas |
| Paddy green | `#25553A` | Links and primary actions, about 8.6:1 with white text |
| Terracotta | `#8E3F2E` | Secondary accent and focus outline on light backgrounds |
| Turmeric | `#F5DA87` | Pinned label background with dark text, about 9.8:1 |
| Emergency red | `#9B242A` | Emergency strip with white text, about 7.8:1 |

- **Type.** Use self-hosted Noto Sans Telugu and Noto Sans. Set body text to at least 18 px, with about 1.65 line height for Telugu. Start page titles at 32 px on phones and scale up to 48 px on desktop. Let content wrap naturally and check Telugu conjuncts, combining marks and line spacing on Android before reducing font payload.
- **Layout.** Use 16 px mobile gutters and 24–32 px on larger screens. Keep the main container within 1120 px and long-form text within roughly 65 characters per line. Start with one column, use two columns for supported layouts from 768 px, and allow three gallery cards from 1024 px when labels fit. Keep content order consistent when it stacks.
- **Controls.** Use 44 px minimum touch targets, visible focus outlines and underlined text links. Provide a skip link, logical headings, page and fragment language attributes, and labels for all icon actions. Keep navigation, language links, sharing, calls and directions available without JavaScript.
- **Photos.** Use an approximately 2:1 desktop hero and a shallow phone crop with an approved focal point. Use 4:3 gallery thumbnails and preserve the original aspect ratio when viewing an image. Render meaningful alt text, using captions where they describe the photo. A lightbox can enhance the full-image links with Escape, arrow controls and focus return.
- **Share previews.** Use stable localized URLs and absolute Open Graph URLs and images on announcement and event detail pages. Use an approved, optimized image when available. Keep the site-wide WhatsApp action on the current page URL.
- **Performance.** Set a first-load budget of 300 KB on both home pages. A working allocation is 45 KB HTML/CSS/JS, 75 KB fonts, 140 KB hero, and 40 KB for remaining assets, measured as cold-cache transfer through initial page load. Load the hero promptly, lazy-load offscreen photos, omit large images from home notice cards, reserve image dimensions and use responsive WebP variants. Use system fallbacks if the font budget or Telugu rendering warrants it.

## Content and publishing design

**Site.** Use static Astro with plain CSS and small scripts for preferences and gallery enhancement. Pin a supported Astro and Node pairing and commit the lockfile. Configure the Pages base path for links, assets, canonical URLs and sharing metadata, then verify the deployed URLs under the project subpath. [Astro deployment guide](https://docs.astro.build/en/guides/deploy/github/) · [Astro prerequisites](https://docs.astro.build/en/install-and-setup/)

**Sheet.** Keep the content tabs in Spec.txt §6. Use dropdowns, date cells, a bilingual how-to tab and hidden sample rows. Define `show` only on publishable rows. For `settings`, a blank optional value disables its feature. Keep the editor-only form link in the how-to tab. Add required stable IDs, bilingual fields for visitor-facing free text such as event venue and directions, and event end time when applicable. Generate IDs once from the admin-controlled import or from reserved, preassigned template IDs. Give volunteers a supply of ready-to-use rows and document how IDs stay with their records.

**Public data.** Read only allowlisted content tabs from a private Sheet via the Sheets API. Store the build reader and restricted log-writer credentials separately. Protect headers and write the log to a separate private spreadsheet. Give the workflow writer edit access to that spreadsheet only, share it with volunteers as viewers, and link it from the how-to tab. Store public news form responses in a separate reviewer-only spreadsheet. A reviewer copies approved text into the appropriate content tab. Exclude submissions and consent records from build outputs, logs and public artifacts.

**Phone publishing.** Put a restricted `Publish website` Google Form link in the instructions tab. Grant volunteers responder access and put the installable submit trigger and GitHub dispatch credential in an admin-only Apps Script project. The confirmation indicates the request was received. The linked, read-only `publish_log` reports request time, deployment outcome and skipped row reasons. Retain manual admin dispatch and the six-hour schedule as recovery paths. Treat two to three minutes as a goal and verify the five-minute acceptance target on a phone. GitHub scheduled runs can be delayed or disabled after inactivity in a public repo, so admins should check the age of the latest successful publish. [Google Forms responder access](https://support.google.com/docs/answer/2839588) · [Apps Script triggers](https://developers.google.com/apps-script/guides/triggers/installable) · [GitHub workflow triggers](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)

**Photos.** Read from the approved private Drive folder at build time. For bulk imports, let an authorized editor submit a folder link and album details through the editor form. Verify the folder is within the approved folder tree. Add hidden draft rows, deduplicate by album and Drive file ID, and let the editor approve captions and visibility in Sheets. Produce WebP variants at 480 and 1600 px where source resolution allows. Strip embedded metadata and publish only approved derivatives. A bad optional photo should leave the corresponding text usable and record the issue.

**Validation and deployments.** Use `Asia/Kolkata` for display and date comparisons. Announcements stay active through the inclusive expiry date, with pinned active notices first and newest first within each group. Hide future-dated notices until their date. Past events switch when their end time or inclusive last day passes. Apply these rules at build time, so scheduled transitions appear after the next successful build. For untimed events generate an all-day calendar entry. For timed events use the published local time and avoid inventing a duration. Expired announcement URLs show a localized expiry state and route back to current notices while the underlying row is still approved. Hidden or withdrawn rows and assets are excluded from the next deployment.

Skip isolated invalid rows and report the tab, row and reason. Treat an unreadable content source or broken required header as a build failure and retain the last good deployment. Serialize publishing runs to prevent stale output from overtaking newer content, and tie the publish log to the deployment result. Link only to validated external URLs. Use Telugu fallback for missing English fields and mark fallback fragments with `lang="te"`.

**Privacy and recovery.** Require approval for identifiable people and guardian consent for identifiable children, including in gallery and hero assets. Require `consent=yes` for the people tab. Keep written permission and submissions in restricted storage. Use verified official contacts by default and require written permission for exceptions. Have two admins rehearse recovery. Use Sheet version history and weekly exports to a restricted Drive backup location. Keep the site free of third-party embeds, analytics and resident data collection during browsing. Residents who choose the news form leave the site to submit it.

## Delivery and verification

| Phase | Build output | Exit check |
|---|---|---|
| 0 · Setup | Confirm repository slug, organization and hosting ownership. Create the static Astro shell, localized routes and Pages deploy. Prototype restricted publishing on Android and settle the backup and intake changes with the owner. | A test shell deploys under the repository base path and the Android prototype can dispatch a restricted request. |
| 1 · Content pipeline | Build the private Sheet template, editing instructions, typed validation, fixture mode and build log. | A valid edit deploys. One invalid row is skipped with a readable explanation. A fetch or schema failure leaves the live site intact. |
| 2 · Pages | Build all ten page types, detail routes, nav, styles, accessible empty states and localized samples. | All routes work in both languages, detail switches keep the same record, direct paths work on Pages, and demo content is clearly marked. |
| 3 · Photos | Add Drive fetching, WebP variants, draft import, consent checks and gallery enhancement. | A 30-photo approved album publishes within five minutes in the pilot. Confirm mobile crops, captions, keyboard behavior and metadata stripping. |
| 4 · Publish workflow | Connect the restricted form, schedule, result log and admin recovery controls. | An authorized Android editor can publish or remove a notice, manage the emergency banner and see a successful change within five minutes. Unauthorized access is rejected. |
| 5 · Handover | Load approved content, provide a Telugu guide and 30-minute training, rehearse recovery, and launch. | Two volunteers independently complete the first four editor workflows in Spec.txt §7. Verify production contains approved content and free hosting works under the organization account. |

Before launch, test an Android phone, 360 px and 390 px layouts, and desktop. Test cold-cache Lighthouse mobile scores of at least 90 for Performance, Accessibility and SEO. Measure the 300 KB cap on both home pages, verify keyboard and no-JavaScript navigation, and check WhatsApp previews, calendar dates, tap-to-call links, directions and the submission form. Exercise missing English, a midnight expiry, an ongoing event, repeated publish requests, a malformed Sheet row, a lost source connection, a hidden row and a rejected photo. Inspect publicly served files and the repository for sample rows, source dumps, credentials, intake records and unapproved imagery.

## Owner decisions and launch content

- **Phase 0.** Confirm the public project slug, the second administrator, volunteer editors and whether the site speaks for the panchayat or is community-run. Start on the GitHub Pages address and leave a custom domain optional.
- **Before translating and laying out real content.** Confirm the Telugu spelling of the village name, district, mandal, PIN code, map destination and nearest town or station. Ask a fluent local reviewer to check Telugu labels, date formatting and draft copy. Use Telugu and English for v1 pending the owner's decision on extra languages.
- **Before public launch.** Collect and approve a short introduction, history and directions, a hero photo with rights and consent, verified office and emergency contacts, place details, current notices and events, and any gallery albums or people stories. Confirm the resident form owner and reviewer. Have the reviewer verify time-sensitive schemes and official links.
- **Later decisions.** Add confirmed community links when available. Keep donations outside v1 until the owner defines the purpose, account ownership and approval process. User accounts, comments, payments, a mobile app, social feeds and live chat remain outside the v1 scope.
