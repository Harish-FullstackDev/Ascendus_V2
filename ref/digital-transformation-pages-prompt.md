# Prompt: Ascendus Digital Transformation & Managed Services pages (HTML)

Paste everything below the line into the Claude project. Attach the two reference PDFs in `ref/` (Website Content & Lead Generation Playbook, Website Development Blueprint) as project knowledge. If you can, also attach screenshots of two or three live Digital Engineering pages (API Development & Integration, Quality Engineering, Enterprise Applications).

---

## 1. Role and output

You are building the **Digital Transformation & Managed Services** pages for the Ascendus corporate website as static HTML files.

Ascendus is an SAP-led Enterprise Technology & Business Transformation company headquartered in Riyadh, serving Saudi Arabia and the GCC. Tagline: Build. Grow. Serve. The readers are business decision makers (CEO, CFO, CIO, CTO, COO, Chief Digital Officer, IT and ERP directors), not developers. In the company's service order this division comes after SAP, E-Invoicing, Microsoft & Cloud and Digital Engineering. Present it as complementary capability. Never make Ascendus look like a generic web agency or IT outsourcer.

Deliver **11 HTML files**, one per page, one file per reply unless I ask for more:

| # | File | URL it represents |
|---|------|-------------------|
| 0 | `digital-transformation.html` | /services/digital-transformation/ |
| 1 | `business-process-optimisation.html` | /services/digital-transformation/business-process-optimisation/ |
| 2 | `technology-advisory.html` | /services/digital-transformation/technology-advisory/ |
| 3 | `data-analytics.html` | /services/digital-transformation/data-analytics/ |
| 4 | `ai-automation.html` | /services/digital-transformation/ai-automation/ |
| 5 | `cybersecurity.html` | /services/digital-transformation/cybersecurity/ |
| 6 | `infrastructure-management.html` | /services/digital-transformation/infrastructure-management/ |
| 7 | `managed-it-services.html` | /services/digital-transformation/managed-it-services/ |
| 8 | `application-support.html` | /services/digital-transformation/application-support/ |
| 9 | `website-development.html` | /services/digital-transformation/website-development/ |
| 10 | `ecommerce-development.html` | /services/digital-transformation/ecommerce-development/ |

Each file is self-contained: semantic HTML5, one `<style>` block, one small vanilla `<script>` block at the end of `<body>`. Use no frameworks, CSS libraries, icon fonts or CDN scripts. Keep the same CSS custom properties, class names and shared components (navbar, mega-menu, hero, section index, FAQ, related services, CTA, footer) identical in every file, so they can later be lifted into the Next.js + Tailwind codebase.

---

## 2. Content source and claim rules

Copy comes from the Playbook, sections 54 to 64 (headline, introduction, business problems, solution story, capabilities, primary CTA, SEO title, meta description), plus the Blueprint's standard service page template. The per-page briefs in section 7 below repeat that copy. Use it word for word where it is given, and write the rest in the same plain, measured voice.

- Describe only what Ascendus can genuinely deliver. Do not invent clients, numbers, results, team sizes, certifications, partner status or case studies.
- Any example figure inside a diagram must be captioned as illustrative: "Illustrative example: …".
- Market figures may only appear with their source and date, as written in the Playbook:
  - PwC Middle East, November 2026: 93% of surveyed GCC technology leaders with visibility of AI budgets expect AI spending to increase. Only 21% say enterprise transformation is being scaled or fully embedded. Only 5% manage AI costs directly against business value.
  - November 2026 enterprise survey: four in ten MENA enterprises cite implementation cost and legacy integration as transformation challenges.
  - Avasant 2026 GCC research themes: resilience, cybersecurity, sovereign cloud, AI-enabled supply chains, automation, cloud modernisation, ERP standardisation.
- Cybersecurity: "We support scoped assessments and improvement initiatives within verified capability." Do not offer penetration testing, SOC services or certifications.
- Managed IT and infrastructure: qualify scope with "where offered" or "within agreed scope". Service levels and response times are "agreed in contract". Never print numbers for them.
- Case studies: use a single slot reading "We have not yet published a case study for this service." Add real ones only when they are approved.
- Spelling: British English (optimisation, organisation, modernise). Headings use Title Case.

---

## 3. Design system (copy it exactly from the existing Digital Engineering pages)

Use the same layout, colours and component shapes as the live Digital Engineering pages. Do not invent a new look.

### Tokens

```css
:root{
  /* text */
  --ink:#2E3033;        /* headings, primary text */
  --muted:#55595E;      /* body, captions */
  --faint:#A4A9B0;      /* idle arrows, disabled */
  /* the single accent: Ascendus blue family */
  --blue:#0061AF;       /* buttons, active states, highlighted element */
  --blue-dark:#004174;  /* button hover */
  --blue-mid:#2D8EC5;   /* accent phrase in H2, FAQ toggle, hover borders */
  --blue-hero:#68C2F2;  /* accent phrase in hero H1 (on dark only) */
  --blue-wash:#E8F1FA;  /* blue tag fill */
  --blue-row:#F3F7FB;   /* selected or hovered row */
  --navy:#00223D;       /* deep text on white buttons */
  --nav-ink:#0E2B4B;    /* navbar text when light */
  /* status: amber = problem / risk, green = resolved / target */
  --amber:#B26A00; --amber-ink:#8A5300; --amber-wash:#FDF8F1; --amber-line:#E8D3B5;
  --green:#1C7A4A; --green-wash:#E7F4EC;
  /* surfaces */
  --bg:#FFFFFF; --bg-alt:#F3F6F9; --bg-soft:#F8FAFC;
  --line:#E2E6EC; --line-2:#D3DAE2; --rule:#E2E7EC; --faq-rule:#C9CFD6;
  /* shape */
  --r-sm:8px; --r-md:12px; --r-lg:16px; --r-tag:4px;
  --shadow:0 10px 28px rgba(10,58,82,.10);
  --ease:cubic-bezier(.16,1,.3,1);
}
```

- **Font:** Switzer (300 Light, 400 Regular, 500 Medium, 600 Semibold), loaded with `@font-face` from `/fonts/switzer/Switzer-*.woff2` and `font-display:swap`. Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`.
- **H1 (hero):** white, 500 weight, 28px mobile, 36px at 640px, 48px at 1024px, line-height 1.15. One accent phrase in `--blue-hero`.
- **H2:** `--ink`, 500 weight, 24px mobile, 32px at 640px, line-height 1.2. One accent phrase in `--blue-mid`, for example "Interfaces Defined <span>Field by Field</span>".
- **Lead:** 16 to 18px, weight 300, line-height 1.5, `--muted`, max-width about 767px.
- **H3 and labels:** 18px, weight 500. Captions 14px `--muted`. SVG text 12 to 15px.
- **Section shell:** padding 32px sides on mobile and 64px from 640px up, 64px vertical on mobile and 80px from 640px up. Backgrounds alternate `--bg` and `--bg-alt`, never two of the same in a row. Header block (H2 and Lead) left-aligned with a 12px gap, then 40 to 48px to the visual.
- **Visual frame:** white, 1px `--line` border, `--r-lg` radius, `--shadow`, 16 to 24px padding, a `<figcaption>` in 14px `--muted` at the top-left.
- **Tags:** squared, never pills. 4px radius, 12px weight 500, padding 2px 8px. Tones: blue (`--blue-wash`/`--blue`), green, amber, grey (`#EEF0F3`/`--muted`).
- **Buttons:** 8px radius, minimum height 48px, 18px text. Primary is `--blue` with white text and `--blue-dark` on hover. Secondary on the hero has a 1px white/60% border and fills white with `--navy` text on hover. On hover they lift 2px. No gradients.
- **Icons:** inline SVG, outline style, 1.75 stroke, round caps and joins, 20 to 24px, `currentColor`. Draw them like Lucide (wallet, split, workflow, chart, shield, headset, server, database, key, file-text, arrow-up-right, check, x). No sparkle, wand, robot, brain or emoji.
- **Photos:** placeholder blocks `#565656` with a centred 14px white/70% label such as "PHOTO: operations team reviewing a process map", plus `width`/`height` attributes and `loading="lazy"` (except the hero). The hero photo is a full-bleed placeholder behind the overlay.

### Shared page frame (identical on all 11 pages)

1. **Navbar:** transparent over the hero with white text, turning white with `--nav-ink` text after 50px of scroll. It hides when scrolling down and returns when scrolling up, ignoring movements under 10px. Logo slot "ASCENDUS" on the left. Items: About Us, Services, Industries, Why Ascendus, Insights, Careers, Contact. Primary CTA on the right: "Request a Consultation".
2. **Services mega-menu** (one of the two interactive components). Opens on hover or keyboard focus, with a 150ms close delay. It is a full-width panel. The left column lists the five divisions in order: SAP & Enterprise Applications, E-Invoicing & Tax Technology, Microsoft & Cloud Solutions, Digital Engineering & Product Development, Digital Transformation & Managed Services. Hovering or focusing a division shows its pages on the right. It opens on the current division. The current page is marked in `--blue` with a 2px underline, not a dot. Esc closes it, and so does any scroll of more than 4px. On mobile it becomes a drawer with an accordion.
3. **Sticky curtain hero:** a 200vh wrapper with the photo layer `position:sticky; top:0; height:100vh`. The page content starts with a `-100vh` margin and a white background, so it slides up over the still photo. Overlay on the photo: `linear-gradient(to bottom, rgba(0,0,0,.80), rgba(0,0,0,.55), rgba(0,0,0,.25))`. The copy block sits at 16% from the top (21% from 640px up) with max-width 1057px:
   - breadcrumb `Services / Digital Transformation / {Page}` using a slash separator in white/40%
   - a 1px white/40% rule
   - H1
   - intro (white/90%, 16 to 20px, max 680px)
   - two buttons: the primary CTA to `/contact/` and a secondary anchor to the page's main visual section
   - fade-up on load: 24px over 0.8s using `--ease`
4. **In-page section index:** a slim sticky bar under the navbar. It appears once the hero has scrolled away and lists the section names as text links, with the current one in `--blue` and a 2px underline. It scrolls horizontally on mobile. No numbers in circles and no dots.
5. **Sections:** the page's own sections from section 7 below.
6. **Related services:** four link cards. They use a white card, 1px `--line-2` border and `--r-md` radius. Each card has a title, an arrow-up-right icon and one line of text. On hover the border turns `--blue-mid` and the card lifts with `--shadow`. Add a case study slot as described in section 2. Lay this block out differently from every content section on the page.
7. **FAQ** (the second interactive component). It uses a 12-column grid: H2 "Frequently Asked <span>Questions</span>" with the lead "Something else on your mind? Ask it in the consultation." in 4 columns, and the list in 8 columns. Only one answer is open at a time, and the first starts open. The toggle is a 32px square with 6px radius and a `--blue-mid` border holding a plus sign; when it opens, the box turns half a turn and becomes a minus on a `--blue-mid` fill. Animate the panel with `grid-template-rows: 0fr → 1fr`. Closed answers stay in the DOM with `inert`. Use `<button aria-expanded aria-controls>`.
8. **CTA band:** a photo placeholder with a black 72% to 36% overlay. Heading (white, 24 to 32px) and description stacked on the left, and a white button on the right (12px radius, `--navy` text, arrow icon that moves 4px on hover). Use the page's primary CTA from the brief.
9. **Footer:** four columns. Company: About Us, Leadership, Why Ascendus, Global Presence, Careers. Enterprise Services: SAP Services, SAP S/4HANA, SAP AMS, SAP Implementation, SAP Migration. Technology Solutions: E-Invoicing, ZATCA, UAE E-Invoicing, Microsoft & Cloud, Digital Engineering, Managed Services. Resources: Industries, Case Studies, Insights, Partnerships, Contact. The bottom row has copyright, Privacy Policy, Terms & Conditions and Cookie Policy separated by spacing, not dots.

Add `<title>` and a meta description from the brief, a canonical URL, Open Graph tags, `BreadcrumbList` and `FAQPage` JSON-LD, and a correct heading order (one H1, H2 per section, H3 inside).

---

## 4. Hard rules (check every section against these)

**Never:**
- dots inside or beside labels, tags, chips or badges, or dot separators between words
- pulsing, glowing, blinking or "live" indicators, or ping rings
- gradient text, gradient buttons, glow, neon borders, glassmorphism or heavy blur. The only gradient allowed is the black photo overlay on the hero and CTA band.
- sparkle, magic wand or generic AI icons, or emoji used as icons
- a small pill or eyebrow label above a headline
- decorative blobs, floating shapes or orbs, or grid and dot-pattern backgrounds
- a default row of three identical cards, or the same card row twice on one page
- radius above 16px (except a FAQ toggle bar end), or any shadow heavier than `--shadow`
- more than one accent colour. Blue is the accent, and amber and green are used only as status colours.
- filler microcopy such as "Learn more", "Read more" or "Discover" on cards
- tabs, sliders, carousels, simulators, toggles that hide the main message, or blank starting states
- a left-text-plus-right-picture layout where text and picture say the same thing twice

**Always:**
- Everything needed to understand a section is visible on load, with no interaction.
- Each section is built around **one drawn visual**: inline SVG or CSS shapes on an aligned grid, consistent stroke weights (1.5px lines, 1.75px icons), a clear hierarchy, and **one highlighted element** in `--blue` (or amber for the problem on a challenges visual). Text is short labels plus a one-line caption.
- A text column may sit beside a visual only when it adds information the visual does not hold, such as the definitions behind the visual's labels. Hovering a list item may highlight the matching part of the visual, as on the existing API Integration page.
- On phones every SVG diagram has its own stacked HTML version. Do not just shrink a wide SVG.
- `role="img"` and a full-sentence `aria-label` on every SVG. Text contrast meets WCAG AA.

### Logos

Do not embed official logos. Wherever a product appears in a diagram or a platforms section, use a **labelled logo slot**: a swappable SVG `<g>` holding a 1px `--line-2` rect, 4px radius, with a neutral text wordmark in `--ink` 500 weight, preceded by the comment:

```html
<!-- REPLACE WITH APPROVED LOGO: Power BI -->
<g class="logo-slot" data-logo="power-bi">
  <rect width="112" height="36" rx="4" fill="#fff" stroke="#D3DAE2"/>
  <text x="56" y="23" text-anchor="middle" font-size="13" font-weight="500" fill="#2E3033">Power BI</text>
</g>
```

Use the same pattern as an HTML `<span class="logo-slot">` outside SVG. Only name products Ascendus can deliver in this division: SAP S/4HANA, SAP ECC, SAP Analytics Cloud, SAP BTP, Microsoft 365, Azure, Power BI, Power Automate, Microsoft Fabric, Azure AI services, SharePoint, Microsoft Entra ID, Microsoft Intune, ZATCA, FATOORA, Next.js, headless CMS, Google Analytics 4, Google Tag Manager, Google Search Console. Where a product is less certain, add `<!-- CONFIRM DELIVERY CAPABILITY -->`. Every platforms section ends with this footnote: "Names describe platforms we work with. They do not imply a vendor partnership, accreditation or certification. Logos are trademarks of their owners."

---

## 5. Motion and performance (the pages must not feel sluggish)

Allowed motion, all of it light:
- soft hover highlight on rows, cards and diagram nodes (background, border or colour, 160 to 200ms)
- hover or focus to reveal secondary detail only (a tooltip line, a highlighted link). Never the main message.
- gentle fade-in (opacity plus 12 to 16px translate, 380 to 600ms) or SVG line draw-in (`stroke-dashoffset`) once, when a section enters the viewport
- number counters that run once (about 900ms), only on real or clearly illustrative numbers
- the in-page section index

Implementation:
- One shared `IntersectionObserver` (threshold 0.3, `unobserve` after the first hit) toggles a `.in` class. CSS does the animation. No scroll listeners for animation.
- Animate only `opacity`, `transform` and `stroke-dashoffset`. Never animate width, height, top, left or filters.
- Under `prefers-reduced-motion: reduce`, show everything in its final state with no movement and counters at their final value.
- Content is in the HTML at its final state. If JS fails, nothing stays hidden. Add the hidden start state only when `<html class="js">` is set by the first inline script line.
- No scroll-jacking or pinned scroll sections (apart from the hero's CSS sticky). No parallax. No `backdrop-filter`.
- Inline SVG only, with no raster diagrams. Photo placeholders are light. Keep the whole page under about 150 KB of HTML, CSS and JS excluding fonts.
- The navbar scroll handler is `passive` and throttled with `requestAnimationFrame`.

---

## 6. Variety rule: no two pages alike

The Digital Engineering pages each follow **one running example** through every section. For example, the API page follows web shop orders into SAP, the warehouse and the e-invoicing platform. Each section draws a different kind of picture of that example. Do the same here.

- Each page has its own running example, given in section 7. It is illustrative, and the page says so once near the top of the first visual.
- **Every visual type may be used once across all 11 pages.** The registry below assigns them. Do not reuse a type on another page, even with different data. If you need to change one, pick a new type and tell me.
- Section order follows the Blueprint template (challenges, solution and capabilities, offerings, outcomes, technologies, industries, methodology, related, FAQ, CTA). Each page may rename, merge or reorder up to two sections where the brief says so. Section headings must be specific to the example, for example "The Link That Fails at 2 a.m., When Nobody Hears It Break", not "Business Challenges".
- Industries and methodology must also look different on every page. The briefs below say how.
- Background alternation, frame style and type scale stay the same. The *visual* changes.

### Visual type registry

| Page | Visual types it owns |
|------|----------------------|
| Overview | gap bar with sourced counters, foundation stack (three steps), grouped service index, before/after matrix, industry photo mosaic, six-stage artefact rail |
| Process Optimisation | cross-department swimlane, fishbone root-cause diagram, current vs target step strip, KPI tree, process-per-industry table, two-week review calendar |
| Technology Advisory | application portfolio map with overlaps, TIME quadrant scatter, weighted scoring bars, three-horizon roadmap, decision-gate timeline, industry decision list |
| Data & Analytics | two conflicting report cards, data lineage flow, annotated dashboard wireframe, data quality scorecard, domain ownership matrix, decision-to-data funnel |
| AI & Automation | pilot-to-production drop-off funnel, use-case heat table, confidence-split document flow, control layers diagram, data readiness checklist, exit-criteria staircase |
| Cybersecurity | layered asset exposure columns, posture maturity heat grid, access creep step chart, 3-2-1 backup and recovery diagram, third-party access table, 30/60/90 remediation lanes |
| Infrastructure | multi-site topology with single points of failure, asset age vs support-end bars, 30-day availability strip, capacity projection line, shared responsibility bar, restore-test log |
| Managed IT | incident recurrence calendar heatmap, scope matrix (systems × hours × locations), escalation ladder, monthly service report mock, transition Gantt, coverage clock |
| Application Support | ticket ping-pong sequence diagram, application landscape with support tiers, incident-to-problem timeline, impact × urgency priority grid, release train calendar, knowledge article anatomy |
| Website Development | annotated homepage audit, content architecture tree, conversion path with drop-offs, Core Web Vitals threshold bars, form before/after field stack, CMS publishing flow |
| E-Commerce | broken order journey, commerce architecture blueprint, product record completeness anatomy, order state timeline across systems, checkout step strip, conversion funnel bars |

---

## 7. Page briefs

Each brief gives the copy from the Playbook, the running example, and the sections with their visual. Write the remaining labels, captions and FAQ answers in the same voice. Give every page 4 or 5 FAQs and 4 related services.

### 0. Digital Transformation & Managed Services (overview)

- **SEO title:** Digital Transformation & Managed Services | Ascendus
- **Meta:** Digital transformation redesigns processes, systems, data and ways of working to improve performance.
- **H1:** Turn Technology Change into <accent>Operational Improvement</accent>.
- **Intro:** Digital transformation redesigns processes, systems, data and ways of working to improve performance. We connect business priorities to a practical roadmap, then help deliver and run it.
- **CTA:** Discuss Your Transformation Priorities. Secondary: "See the transformation services" to #services.
- **Running example:** none. The overview is the map of the whole division.

Sections:
1. **Why Transformation Programmes Stall.** Gap bar: two horizontal bars from the PwC figures, 93% expecting AI spend to rise and 21% scaling transformation, with counters and the gap between them highlighted in amber. Under them, four short problem labels from the Playbook (spend without outcomes, fragmented ownership, manual processes, poor visibility), each with an icon. Cite the source under the chart.
2. **Three Steps That Build on Each Other.** Foundation stack: three stacked blocks drawn bottom-up. Stabilise (Infrastructure, Application Support, Cybersecurity, Managed IT) at the base, then Optimise (Process Optimisation, Data & Analytics), with Transform (AI & Automation, Technology Advisory, Website, E-Commerce) on top and highlighted. Each block lists its "signs you are ready" as short labels. Caption: steps overlap, and discovery sets the order.
3. **Ten Services, One Roadmap** (`id="services"`). Grouped service index: a ruled list grouped under the three steps. Each row has the service name, one-line summary, two problem tags in amber and an arrow link. This is a list, not cards.
4. **What Changes When Transformation Lands.** Before/after matrix: five rows (Priorities, Processes, Decisions, Risk, Operations), with "before" in a muted column, a connecting arrow and "after" in an ink column with a green check. Use the rows from the existing overview data.
5. **Transformation Across Industries.** Photo mosaic of mixed tile sizes (one large, five small) for Manufacturing, Retail and distribution, Banking and financial services, Energy and utilities, Government and public sector, Telecommunications. Each tile has a name and a one-line need visible on load (no hover reveal). Cite the Avasant themes in the lead.
6. **Platforms and Practices Behind the Work.** Logo slots grouped under four short headings (process and automation, data and AI, security and infrastructure, service management), laid out as a single ruled table with no cards.
7. **How a Transformation Engagement Runs.** Six-stage artefact rail: a horizontal line with six stations (Discovery, Assessment, Solution design, Implementation, Transition, Improvement). Under each station is the artefact leadership signs off. Draw a return arrow from Improvement back to Discovery.
8. Related (SAP & Enterprise Applications, E-Invoicing, Microsoft & Cloud Solutions, Digital Engineering), FAQ, CTA.

### 1. Business Process Optimisation

- **SEO title:** Business Process Optimisation Consulting | Ascendus
- **Meta:** Sustainable improvement starts by understanding how work moves across departments and where decisions are delayed.
- **H1:** Remove Process Friction <accent>Before Automating It</accent>.
- **Intro:** Sustainable improvement starts by understanding how work moves across departments and where decisions are delayed.
- **Problems:** repeated approvals, duplicate entry, bottlenecks, unclear ownership.
- **Solution story:** We map current processes, identify root causes and prioritise improvements before recommending redesign or automation.
- **Capabilities:** process discovery, mapping, bottleneck analysis, target process, KPI definition, automation assessment.
- **CTA:** Review a Business Process with Us.
- **Running example:** a supplier invoice moving from receipt to payment at a distributor, across Procurement, Warehouse, Finance (AP) and the Approver.

Sections:
1. **Challenges: "Fourteen Steps, Four Departments, One Invoice".** Cross-department swimlane: four lanes, illustrative steps as small boxes, an amber loop arrow where approval repeats, a duplicate-entry marker where the invoice is keyed twice, and the bottleneck step highlighted. Beside it, a ruled list defines the four problems. Hovering a problem highlights its spot in the lanes.
2. **Solution: "Why It Stalls, Not Just Where".** Fishbone diagram: the effect is "Invoice paid late", with bones for People, Process, Systems, Data, Policy and Measures, 2 or 3 causes each. One root cause is highlighted in blue, for example "No owner for price mismatches".
3. **Offerings: "Six Activities, Six Artefacts".** Vertical numbered sequence with a connecting line: each capability paired with the document it produces (process inventory, current-state map, bottleneck log, target process, KPI sheet, automation shortlist). A single column, not a card grid.
4. **Outcomes: "The Same Invoice, Redesigned".** Current vs target step strip: two horizontal step strips aligned on one axis. Removed steps fade out in grey with a strikethrough, and changed steps turn green. Caption: illustrative, with real measures agreed in discovery.
5. **Measures: "Measures With Owners".** KPI tree: one outcome measure (days to pay) branching into three drivers and then leading indicators, each leaf with an owner role tag.
6. **Technologies: BPMN and automation.** A compact BPMN notation key (event, task, gateway, lane) drawn in the house style, followed by a row of logo slots: Power Automate, SAP BTP, Microsoft 365.
7. **Industries.** Ruled table with columns for industry, the process we would review first, and the typical friction.
8. **Methodology: "A Two-Week Process Review".** Calendar strip: ten working days as columns, with activities as bars (interviews, walkthroughs, mapping, validation, readout). The readout day is highlighted.
9. Related (Data & Analytics, AI & Automation, Technology Advisory, SAP S/4HANA Transformation), FAQ, CTA.

### 2. Enterprise Technology Advisory

- **SEO title:** Enterprise Technology Advisory & IT Strategy | Ascendus
- **Meta:** Leaders need a clear view of current-state constraints and decisions that shape cost, resilience and agility.
- **H1:** Make Technology Decisions <accent>with the Business in View</accent>.
- **Intro:** Leaders need a clear view of current-state constraints and decisions that shape cost, resilience and agility.
- **Problems:** unclear roadmap, overlapping platforms, integration debt, competing investment priorities.
- **Solution story:** We frame the business problem, assess the technology landscape and structure options for leadership consideration.
- **Capabilities:** landscape review, roadmap, application portfolio, architecture, integration, prioritisation.
- **CTA:** Discuss Your Technology Roadmap.
- **Running example:** a manufacturer on SAP ECC with three reporting tools, two CRMs and a growing set of custom integrations, deciding what to fund next year.

Sections:
1. **Challenges: "Three Tools That Answer the Same Question".** Application portfolio map: a capability grid (Finance, Sales, Supply chain, HR, Reporting) with applications placed as small blocks. Overlaps are bracketed in amber ("3 reporting tools"), and an integration-debt counter shows the number of point-to-point links.
2. **Solution: "Every Application, One Decision".** TIME quadrant scatter (Tolerate, Invest, Migrate, Eliminate): business value on one axis and technical fitness on the other, with each application from the example plotted. One application is highlighted, with its rationale in the caption.
3. **Offerings.** A two-column ruled list of the six capabilities. Each entry has its question ("What do we already own?", "What should we fund first?") and the deliverable.
4. **Prioritisation: "Investments Ranked Against Criteria You Agree".** Weighted scoring bars: five candidate initiatives scored on four criteria (value, risk, cost, dependency), with stacked horizontal bars and the top-ranked one highlighted. The criteria weights are shown above.
5. **Outcomes: "A Roadmap Leadership Can Fund".** Three-horizon roadmap: Now, Next and Later columns with swimlanes for Applications, Data, Integration and Infrastructure, and initiative bars with dependency arrows.
6. **Technologies.** Architecture layers as one labelled band diagram (Experience, Applications, Integration, Data, Infrastructure) with logo slots placed in their layer: SAP S/4HANA, SAP BTP, Azure, Microsoft 365, Power BI.
7. **Industries.** Ruled list of the decision each industry faces most often (for example "Banking: consolidate channels before adding new ones").
8. **Methodology: "Four Decision Gates".** Decision-gate timeline: a horizontal line with diamond gates (Problem framed, Landscape agreed, Options compared, Roadmap approved). Under each gate are the attendees and the decision taken.
9. Related (Process Optimisation, Data & Analytics, SAP S/4HANA Transformation, Application Modernisation), FAQ, CTA.

### 3. Data & Analytics

- **SEO title:** Enterprise Data & Analytics Services | Ascendus
- **Meta:** Data value depends on quality, governance, access and the questions leaders need answered.
- **H1:** Turn Business Data into a More <accent>Reliable Decision Asset</accent>.
- **Intro:** Data value depends on quality, governance, access and the questions leaders need answered.
- **Problems:** conflicting reports, siloed data, unclear ownership, delayed reporting.
- **Solution story:** We define priority use cases, assess data sources and establish an analytics roadmap aligned to decisions.
- **Capabilities:** data assessment, reporting strategy, integration, dashboards, BI, data quality and governance.
- **CTA:** Discuss Your Data and Analytics Priorities.
- **Running example:** monthly revenue, where Finance and Sales bring different numbers to the same leadership meeting.

Sections:
1. **Challenges: "Two Reports, Two Revenue Figures".** Two report cards side by side showing the same month with different illustrative totals, the difference highlighted in amber. Thin lines trace each figure back to its source (SAP billing, CRM export, spreadsheet). Problem labels sit on the lines.
2. **Solution: "One Definition, Traced End to End".** Data lineage flow from left to right: Sources, Integration, Governed model, then a single highlighted measure ("Net revenue, one definition"), then Dashboards. Owner tags sit under each stage.
3. **Offerings: "What Leaders See".** Annotated dashboard wireframe drawn in grey blocks (KPI tiles, trend line, table). Six numbered callouts map each capability to the part it shapes.
4. **Data quality: "Quality You Can Read at a Glance".** Scorecard with five dimensions (completeness, validity, consistency, timeliness, uniqueness) as horizontal bars with amber/green status and illustrative values.
5. **Governance: "Every Domain Has an Owner".** Matrix with data domains (Customer, Product, Supplier, Finance, Employee) as rows and roles (Owner, Steward, Consumer) as columns, filled with squared marks.
6. **Technologies.** Logo slots on the lineage stages they belong to (SAP Analytics Cloud, Power BI, Microsoft Fabric, Azure, SAP S/4HANA), drawn as a compact version of the lineage, not cards.
7. **Industries.** Ruled table with columns for industry, the decision leaders ask for, and the measure behind it.
8. **Methodology: "Start From the Decision".** Decision-to-data funnel, narrowing downward: Decision, Question, Measure, Data needed, Source. Each tier carries the running example.
9. Related (Power BI & Analytics, AI & Automation, Process Optimisation, SAP Analytics & Reporting), FAQ, CTA.

### 4. AI & Intelligent Automation

- **SEO title:** AI & Intelligent Automation for Business | Ascendus
- **Meta:** AI initiatives need a defined business case, usable data, integration, governance and human oversight.
- **H1:** Move from AI Experimentation to <accent>Governed Business Value</accent>.
- **Intro:** AI initiatives need a defined business case, usable data, integration, governance and human oversight.
- **Problems:** pilots without scale paths, unclear ROI, fragmented data, legacy integration, governance concerns.
- **Solution story:** We identify practical use cases, assess readiness and define controlled automation or AI integration. Start with a measurable process problem.
- **Capabilities:** use-case discovery, workflow automation, document automation opportunities, data readiness, integration, governance.
- **CTA:** Identify an AI or Automation Use Case.
- **Running example:** supplier documents (invoices, delivery notes) arriving by email, read and posted to SAP with a person reviewing anything uncertain.
- **Icon rule:** use a document, a workflow and a check-person. Never sparkles, brains or robots.

Sections:
1. **Challenges: "Spending Rises, Scaling Does Not".** Drop-off funnel showing the sourced PwC figures (93%, 21%, 5%) as narrowing bars with counters. The 5% bar ("manage AI cost against business value") is highlighted in amber. Cite the source.
2. **Solution: "Pick the Use Case the Data Can Support".** Heat table: about six candidate use cases as rows, with columns for Business value, Data readiness, Integration effort and Risk, shaded in three blue tints. The chosen row (document intake) is highlighted.
3. **Offerings: "One Document, Two Paths".** Confidence-split flow: Email, Extract, then a confidence check that splits. High confidence goes to an automatic post to SAP (green). Low confidence goes to a human review queue (highlighted) and then posting. An audit log line runs under both paths.
4. **Governance: "Controls Around the Model".** Control layers drawn as nested rectangular bands around a central "Model / automation" block: Data access, Policy and approvals, Human review, Audit and monitoring. Each band carries one-line labels. These are rectangles, not rings or orbs.
5. **Readiness: "Is the Data Ready?".** Checklist per data source (supplier master, PO history, scanned documents) with criteria ticked green or flagged amber.
6. **Technologies.** Logo slots: Power Automate, Azure AI services, SAP BTP, Microsoft 365, plus "RPA platforms" as a text slot. They sit in a single ruled row grouped as Orchestrate, Understand and Integrate.
7. **Industries.** Ruled table with columns for industry, a document or workflow worth automating first, and why.
8. **Methodology: "Pilot to Production, With Exit Criteria".** Staircase: four rising steps (Discover, Prove, Pilot, Scale). Each step's riser shows the exit criterion needed to climb it.
9. Related (Process Optimisation, Data & Analytics, Invoice Automation, Power Platform), FAQ, CTA.

### 5. Cybersecurity Solutions

- **SEO title:** Cybersecurity Advisory & Solutions | Ascendus
- **Meta:** Cybersecurity is an enterprise risk and continuity issue across identity, endpoints, cloud, applications and data.
- **H1:** Protect Business Operations <accent>While Enabling Digital Growth</accent>.
- **Intro:** Cybersecurity is an enterprise risk and continuity issue across identity, endpoints, cloud, applications and data.
- **Problems:** unclear security posture, inconsistent access, limited monitoring, third-party exposure.
- **Solution story:** We support scoped assessments and improvement initiatives within verified capability. Specialist testing and certifications are advertised only where qualified.
- **Capabilities:** security posture, identity and access, cloud and application security, backup, remediation roadmap.
- **CTA:** Discuss Your Security Priorities.
- **Running example:** an organisation with about 400 users, Microsoft 365, an SAP system and two cloud workloads, reviewing its posture for the first time.

Sections:
1. **Challenges: "Where the Exposure Sits".** Five columns (Identity, Endpoints, Cloud, Applications, Data) with assets stacked as small blocks. Exposure markers in amber show, for example, shared admin accounts, unmanaged laptops and a supplier with standing access. One marker is highlighted.
2. **Solution: "Posture, Known Rather Than Assumed".** Maturity heat grid with the five domains as rows and maturity levels 1 to 5 as columns. A current marker in amber and a target marker in blue are joined by a short arrow. Caption: illustrative scoped assessment.
3. **Identity: "Access That Grows Without Anyone Noticing".** Access creep step chart: one employee's access rights stepping up through Joiner, Mover and Mover again, never stepping down until a review (highlighted) resets them.
4. **Backup: "Recover, Not Just Copy".** 3-2-1 diagram (three copies, two media, one off-site) drawn as blocks. Beside it, a recovery timeline marking RPO and RTO labelled "agreed per system".
5. **Third parties.** Supplier access table with columns for supplier, systems reached, access type and review status (amber/green tags).
6. **Outcomes: "A Remediation Roadmap".** Three lanes (First 30 days, 60, 90) with actions as bars. Quick wins are highlighted.
7. **Technologies.** Logo slots: Microsoft Entra ID, Microsoft Intune, Azure, Microsoft 365, each marked `<!-- CONFIRM DELIVERY CAPABILITY -->`, laid out as a single labelled row mapped to the five domains.
8. **Industries.** Ruled list of the data each industry protects first.
9. **Methodology.** This page merges methodology into section 6 and says so in the lead. Do not add a separate process visual.
10. Related (Microsoft Security, Infrastructure Management, Managed IT Services, Cloud Migration & Management), FAQ (must include "Do you provide penetration testing or certifications?" with the Playbook answer), CTA.

### 6. IT Infrastructure Management

- **SEO title:** IT Infrastructure Management Services | Ascendus
- **Meta:** Infrastructure affects productivity, availability and business application performance.
- **H1:** Build a More Reliable Foundation <accent>for Business Technology</accent>.
- **Intro:** Infrastructure affects productivity, availability and business application performance.
- **Problems:** unplanned downtime, ageing infrastructure, network fragmentation, capacity and backup gaps.
- **Solution story:** We assess infrastructure needs and plan improvements or managed responsibilities within agreed scope.
- **Capabilities:** infrastructure review, network and cloud assessment, monitoring, backup and recovery, capacity planning.
- **CTA:** Review Your Infrastructure Requirements.
- **Running example:** a Riyadh head office, a warehouse and a branch connected to an Azure workload.

Sections:
1. **Challenges: "One Link Down, Three Sites Waiting".** Multi-site topology: the three sites plus cloud as nodes with network links. Single points of failure are marked in amber, and the critical one is highlighted with its impact ("Warehouse cannot post goods receipts").
2. **Solution: "What Is Ageing, and When Support Ends".** Asset age bars: devices as horizontal bars from purchase date to today, with the vendor support-end line drawn across. Bars past it are amber.
3. **Monitoring: "Thirty Days at a Glance".** Availability strip: services as rows and 30 day-cells each, green or amber. Static, illustrative, and not presented as live data.
4. **Capacity: "When Storage Runs Out, Before It Does".** Projection line chart: usage trend with a dashed projection crossing the threshold, and the crossing month highlighted.
5. **Backup and recovery.** Restore-test log: a ruled table with columns for system, last restore test, result tag and next test.
6. **Engagement: "Who Owns What".** Shared responsibility bar: one horizontal bar per layer (Facilities, Network, Servers, Cloud, Backup), split between Client and Ascendus, labelled "within agreed scope".
7. **Technologies.** Logo slots: Azure, Microsoft Intune, plus text slots for "Network monitoring" and "Backup platform", in a single ruled row.
8. **Industries.** Ruled table with columns for industry and the site or uptime constraint that matters.
9. **Methodology.** Four stages (Assess, Plan, Transition, Manage) written into the lead of section 6. No separate visual.
10. Related (Managed IT Services, Cybersecurity, Cloud Migration & Management, Microsoft Azure), FAQ, CTA.

### 7. Managed IT Services

- **SEO title:** Managed IT Services for Business | Ascendus
- **Meta:** Technology operations can become difficult to manage alongside transformation projects.
- **H1:** Keep Technology Operations <accent>Aligned with Business Needs</accent>.
- **Intro:** Technology operations can become difficult to manage alongside transformation projects.
- **Problems:** reactive support, unclear ownership, recurring incidents, limited reporting.
- **Solution story:** We define systems, service hours, locations, escalation and reporting before agreeing a managed support model.
- **Capabilities:** incident and request management, application or infrastructure support where offered, monitoring, service reporting.
- **CTA:** Discuss a Managed Services Requirement.
- **Running example:** an IT team of four running daily operations while an ERP programme is underway.

Sections:
1. **Challenges: "The Same Incident, Every Month".** Calendar heatmap: twelve months by weeks, with incident counts shaded. One recurring incident type is highlighted in amber across the months.
2. **Solution: "Scope Before Service".** Scope matrix with systems as rows and service hours and locations as columns, filled with squared "in scope" marks. A legend notes that service levels are agreed in contract.
3. **Escalation: "Who Picks It Up, and Then Who".** Escalation ladder with three rungs (Service desk, Specialist, Vendor or Ascendus lead). Each rung shows the hand-off trigger. Response targets read "agreed in contract".
4. **Reporting: "A Report Leaders Read".** Monthly service report mock: four counter tiles (tickets opened, resolved, recurring, open problems) with illustrative values and counters, one sparkline, and a "top recurring causes" list.
5. **Transition: "Four Weeks to Steady State".** Gantt with knowledge transfer, documentation, shadowing, reverse shadowing and go-live as bars across four weeks.
6. **Coverage: "Hours That Match the Business".** Coverage clock: a 24-hour dial with business hours and extended cover as two arcs. This is a data chart, not decoration.
7. **Technologies.** Text slots: ITIL-aligned processes, service desk tooling, monitoring and alerting, plus logo slots for Microsoft 365 and Azure, in a single ruled row.
8. **Industries.** Ruled list of the operating hours each industry needs covered.
9. Related (Application Support, Infrastructure Management, Cybersecurity, SAP Application Management Services), FAQ, CTA.

### 8. Application Support Services

- **SEO title:** Enterprise Application Support Services | Ascendus
- **Meta:** Business applications support finance, procurement, sales, HR and operations.
- **H1:** Keep Critical Business Applications Working <accent>for the People Who Depend on Them</accent>.
- **Intro:** Business applications support finance, procurement, sales, HR and operations.
- **Problems:** incidents, recurring defects, unclear escalation, outdated documentation, enhancement backlogs.
- **Solution story:** We define support scope, ownership, prioritisation, escalation and service reporting for the agreed application landscape.
- **Capabilities:** incident support, problem analysis, enhancements, release support, documentation, service reviews.
- **CTA:** Discuss Your Application Support Needs.
- **Running example:** a finance user who cannot release a purchase order the day before month-end.

Sections:
1. **Challenges: "Passed Around for Three Days".** Ticket ping-pong sequence diagram with lifelines for User, IT helpdesk, Functional team, Technical team and Vendor. Arrows bounce back and forth with day labels, and the final unanswered hand-off is highlighted in amber.
2. **Solution: "Every Application, a Clear Level of Support".** Application landscape: applications as tiles grouped by business area (Finance, Procurement, Sales, HR, Operations). Each tile carries a tier tag (Full support, Functional only, Monitor) and named ownership.
3. **Problem analysis: "Fix the Cause, Not the Ticket".** Timeline of incident markers recurring weekly, then a highlighted root-cause fix, then a clear stretch with no recurrence. Labelled illustrative.
4. **Prioritisation: "How Tickets Are Ranked".** Impact × urgency grid: a 3 × 3 grid with P1 to P4 cells, shaded in blue tints and amber for P1. The running example's ticket is plotted.
5. **Enhancements and releases.** Release train calendar: monthly release windows across six months, with enhancements as small blocks in each window and one window highlighted.
6. **Documentation: "Knowledge That Stays".** Knowledge article anatomy: a mock article (symptom, cause, fix, owner, last reviewed) with numbered callouts.
7. **Technologies.** Logo slots: SAP S/4HANA, SAP ECC, Microsoft 365, SharePoint, plus text slots for service desk tooling.
8. **Industries.** Ruled table with columns for industry, the application whose outage hurts most, and the business moment.
9. **Service reviews.** Merged into the lead of section 5 as one line. No separate visual.
10. Related (SAP Application Management Services, Managed IT Services, SAP Support & Maintenance, Quality Engineering & Testing), FAQ, CTA.

### 9. Enterprise Website Development

- **SEO title:** Enterprise Website Development | Ascendus
- **Meta:** An enterprise website should help buyers understand capabilities, build trust and take the next step.
- **H1:** Build a Digital Experience That <accent>Supports Business Growth</accent>.
- **Intro:** An enterprise website should help buyers understand capabilities, build trust and take the next step.
- **Problems:** outdated content, poor mobile experience, unclear proposition, weak lead forms, slow pages.
- **Solution story:** We plan and develop business websites around audience needs, content architecture, conversion paths, performance and maintainability.
- **Capabilities:** website strategy, UX/UI, corporate sites, Next.js, CMS, SEO foundations, analytics, maintenance.
- **CTA:** Discuss Your Website Project.
- **Running example:** a B2B services company whose website gets visits but few consultation requests.
- **Positioning note:** this is complementary capability, so keep the tone measured and avoid agency language.

Sections:
1. **Challenges: "Five Reasons a Buyer Leaves".** Annotated homepage audit: a grey wireframe of an old homepage with five numbered amber markers (vague headline, no proof, buried CTA, 12-field form, slow hero image). A ruled list beside it defines each marker.
2. **Solution: "Content Built Around Buyer Questions".** Content architecture tree: Home, then service divisions, then service pages, plus Industries, Insights and Contact. The highlighted path leads to one service page.
3. **Conversion: "From Search to Consultation".** Conversion path: Search, Service page, Proof, Form, Thank-you, with illustrative drop-offs between steps as narrowing connectors and the largest drop in amber.
4. **Performance: "Fast Enough for Google's Thresholds".** Core Web Vitals threshold bars for LCP (good ≤ 2.5s), INP (good ≤ 200ms) and CLS (good ≤ 0.1), each with good, needs-improvement and poor bands and a target marker. These are Google's published thresholds, not Ascendus claims.
5. **Forms: "Fewer Fields, More Enquiries".** Two field stacks: an old form with 12 fields beside a new one with the Blueprint's 8 (Full Name, Business Email, Company, Job Title, Country, Service, Description, Consent). Removed fields fade in grey.
6. **CMS: "Your Team Publishes, Safely".** Publishing flow (Draft, Review, Approve, Publish, Measure) with a role tag on each step.
7. **Technologies.** Logo slots: Next.js, headless CMS, Google Analytics 4, Google Tag Manager, Google Search Console, in a single ruled row grouped as Build, Manage and Measure.
8. **Industries.** Ruled table with columns for industry and what a buyer needs to find first.
9. Related (UI/UX Design, Web Application Development, E-Commerce, Data & Analytics), FAQ, CTA.

### 10. E-Commerce Development

- **SEO title:** E-Commerce Development Services | Ascendus
- **Meta:** Commerce platforms must connect product information, customer journeys, payments, fulfilment, inventory and finance.
- **H1:** Create Commerce Experiences <accent>Connected to Your Operations</accent>.
- **Intro:** Commerce platforms must connect product information, customer journeys, payments, fulfilment, inventory and finance.
- **Problems:** disconnected inventory and orders, manual fulfilment, poor product information, integration gaps.
- **Solution story:** We assess customer journeys and back-office requirements before shaping platform, integration and operational scope.
- **Capabilities:** e-commerce discovery, storefront, catalogue, ERP/API integration, checkout, analytics, support.
- **CTA:** Discuss Your E-Commerce Requirements.
- **Running example:** a Saudi distributor selling online, where the store shows stock the warehouse no longer has.
- **Distinct from the API page:** do not use a field-mapping table. That visual belongs to API Development & Integration.

Sections:
1. **Challenges: "Sold Online, Out of Stock in the Warehouse".** Broken order journey: Customer orders, Store confirms, Stock check (break highlighted in amber: "Stock updated nightly"), Warehouse, Invoice. Problem labels sit at each break.
2. **Solution: "Store, Stock and Finance on One Blueprint".** Commerce architecture: a storefront at the top, then PIM, Payments, Order management, with SAP S/4HANA at the centre (highlighted) feeding the warehouse and the e-invoicing platform. ZATCA and FATOORA appear as logo slots on the e-invoicing node. Caption: Ascendus supports readiness and integration and does not claim accreditation.
3. **Catalogue: "A Product Record That Sells".** Product record anatomy: a mock product entry (title, images, attributes, Arabic and English text, price, stock, VAT category) with completeness tags (green or amber) per field.
4. **Outcomes: "One Order, Every System, In Order".** Order state timeline: a horizontal time axis with lanes for Store, SAP, Warehouse and E-invoicing. The order's state changes are placed in time, and the e-invoice clearance step is highlighted.
5. **Checkout.** Step strip (Cart, Details, Delivery, Payment, Confirmation) with the fields each step needs and one friction point removed.
6. **Analytics: "Where Buyers Drop".** Funnel bars from sessions to purchase with illustrative values that count up once, with the biggest drop highlighted.
7. **Technologies.** Logo slots: SAP S/4HANA, Azure, Power BI, Google Analytics 4, plus text slots for "Commerce platform" and "Payment gateway" (`<!-- CONFIRM DELIVERY CAPABILITY -->`).
8. **Industries.** Ruled table with columns for industry and the commerce model (B2B portal, B2C store, distributor ordering).
9. Related (API Development & Integration, Saudi Arabia ZATCA E-Invoicing, Website Development, SAP S/4HANA Transformation), FAQ, CTA.

---

## 8. Working method

1. Before writing page 0, reply with a short plan: the shared frame (navbar, mega-menu, hero, section index, FAQ, related, CTA, footer) as one HTML skeleton, the CSS tokens, and the JS (observer, counters, navbar, mega-menu, FAQ). Wait for my approval.
2. Then build one page per reply, in the order of the table in section 1.
3. At the end of each page, add a checklist as an HTML comment confirming:
   - each hard rule in section 4
   - the visual registry was respected
   - the one highlighted element in each visual
   - which figures are illustrative and which are sourced
   - every `REPLACE WITH APPROVED LOGO` slot used
4. Never shorten copy taken from the Playbook. If something here conflicts with the Playbook's claim rules, the claim rules win. Tell me about the conflict.
