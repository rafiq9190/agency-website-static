# Design source files

These are the original page designs, copied from the Claude design canvas
"Local Agency — Color Scheme & Presentation Plan"
(https://claude.ai/artifact/KMrgeDFHN7DXEJab8MPGY5) so that any tool can read
them without logging in to claude.ai.

**Snapshot taken:** 13 Dec 2026. If the canvas changes, export the files again
and replace the ones in `pages/`.

These files are the **reference to build from**, not part of the website. Next.js
does not use this folder.

## How to read a design file

Each `pages/*.dc.html` file is one full page, written as plain HTML:

- **Layout and look:** every element has its styles inline (`style="…"`):
  colours, sizes, spacing, fonts. Convert them to the Tailwind tokens in
  `app/globals.css` and the components in `components/ui/`. Don't copy the inline
  styles into the code.
- **Sections:** each `<section id="…">` is one block of the page. The ids match the
  checklists in `TASKS.md`.
- **Shared CSS:** the `<helmet><style>` block at the top holds hover effects,
  animations (`@keyframes`) and responsive rules (`@media`).
- **`{{ name }}` placeholders:** values filled in by the script at the bottom
  of the file (`renderVals()`), often lists of cards or FAQ items.
- **`<sc-for>`:** repeats its content for each item in a list from that script.
  **`<sc-if>`:** shows its content only in some states.
- **`<dc-import>`:** pulls in another design file (for example the shared header).
- **`[BRACKETED]` text:** placeholders for real details (prices, phone, numbers).
- The files load `./support.js` (the canvas's renderer), which isn't included, so
  they won't display correctly if opened in a browser. Read them as source.

## Which file is which page

| #  | Design file                    | Page                     | Route                       |
|----|--------------------------------|--------------------------|-----------------------------|
| 1  | `pages/Main.dc.html`           | Color scheme (reference) | —                           |
| 2  | `pages/Plan.dc.html`           | Homepage plan (reference)| —                           |
| 3  | `pages/Home.dc.html`           | Homepage                 | `/`                         |
| 4  | `pages/Services.dc.html`       | Services                 | `/services`                 |
| 5  | `pages/LocBusiness.dc.html`    | Business Solutions       | `/business-solutions`       |
| 6  | `pages/LocAgency.dc.html`      | Agency Partnerships      | `/agency-partnerships`      |
| 7  | `pages/LocWeb.dc.html`         | Web Development          | `/services/web-development` |
| 8  | `pages/LocCommerce.dc.html`    | E-commerce               | `/services/ecommerce`       |
| 9  | `pages/LocAutomation.dc.html`  | AI & Automation          | `/services/ai-automation`   |
| 10 | `pages/LocSoftware.dc.html`    | Custom Software          | `/services/custom-software` |
| 11 | `pages/LocSeo.dc.html`         | SEO & Digital Growth     | `/services/seo`             |
| 12 | `pages/LocCms.dc.html`         | Headless CMS             | `/services/headless-cms`    |
| 13 | `pages/LocMobileApp.dc.html`   | Mobile App Development   | `/services/mobile-apps`     |
| 14 | `pages/LocMvp.dc.html`         | MVP Development          | `/services/mvp`             |
| 15 | `pages/LocWork.dc.html`        | Work & Portfolio         | `/work`                     |
| 16 | `pages/LocCase.dc.html`        | Case study template      | `/work/[slug]`              |
| 17 | `pages/LocContact.dc.html`     | Contact & Inquiry        | `/contact`                  |
| 18 | `pages/LocThanks.dc.html`      | Inquiry confirmation     | `/contact/thank-you`        |
| 19 | `pages/LocInsights.dc.html`    | Insights & Blog          | `/insights`                 |
| 20 | `pages/LocArticle.dc.html`     | Article template         | `/insights/[slug]`          |
| 21 | `pages/LocNav.dc.html`         | Global navigation        | shared component            |
| 22 | `pages/LocNavMenu.dc.html`     | Mobile menu              | shared component            |
