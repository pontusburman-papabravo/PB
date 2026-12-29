# Sources and facts

Checked 6 October 2026. Copy on the site should stay inside this list. If a number, date or title is not here, it does not go on the site.

## Used

### Identity and contact

From the HTML of `https://www.papabravo.se/`:

- Papa Bravo AB
- Pontus Burman
- Email: `pontus.burman@papabravo.se`
- Phone: `+46 735 35 22 12`
- LinkedIn: `https://www.linkedin.com/in/pontusburman/`
- Previous line on the site: “Adopt Evolve Transform” (not reused as the headline)
- “over two decades” / “over 20 years” of experience

No reusable logo file was published. The monogram in `public/favicon.svg` is a placeholder, not a new brand mark.

### Company register

Public company records (Bolagsfakta, Allabolag and Syna, all citing the same organisation number):

- Legal name: Papa Bravo AB
- Organisation number: 559244-7576
- Registered 2020
- Active limited company
- Board member: Pontus Burman
- Business: consulting in IT and management

The registered street address is a residential address. It is not printed in the page text. Stockholm is still how the visible pages name the location, matching the public LinkedIn profile. On 14 October 2026 Pontus asked for the street in JSON-LD only: Sprängarvägen 21, Åkersberga, on both Organization and Person, with the LinkedIn `sameAs`.

Revenue, profit, employee count and similar figures from those registries are **not** used. They are not useful to a buyer here, and publishing “one employee” fights the tone the site is meant to hold without adding anything a client needs.

### Roles, as published on papabravo.se

| Organisation | Role on the old site | Years on the old site |
| --- | --- | --- |
| Getinge | Product/Project Manager, point-of-care devices | 2023 – present |
| Northfork | CTO, Scrum Master, Product Owner | 2022 |
| Eniro Group | Group CTO (described as interim) | 2021 – 2022 |
| Trustly | Head of Platform, Scrum Master, Product Owner | 2020 – 2021 |
| Unilabs | IT Director North | 2017 – 2020 |
| Medhelp | CIO | 2015 – 2017 |
| Klarna | Manager, Cloud and Middleware | 2014 – 2015 |
| Klarna | Head of Infrastructure | 2014 |
| Unibet | Project Manager | 2013 – 2014 |
| Unibet | Line Manager | 2012 – 2013 |

The old page also summarises systems administration and consulting from about 1999 to 2012. Individual employers from that period are not listed on the new site. A “SEK 50M” programme is mentioned in that mixed section and is **not** repeated: the bullet bundles several claims and is not a clean, attributable result.

Team sizes (“around 25 people”, “4 teams”) are on the old page. The new copy describes the scope (infrastructure, cloud, databases, servers) and does not repeat the headcount.

“Cost reduction” at Unilabs is not repeated as an outcome. No figure was published.

The old site wrote Getinge as 2023–present. Pontus has confirmed that it ended in 2024. The site lists the role and does not show the years.

### Confirmed by Pontus, 6 October 2026

- Avanza — Engineering Manager for two teams — Dec 2025 – Dec 2026 (consultant). Shown on the site as `Dec 2025 – Dec 2026`. Two development teams in a Java grouping on the system underpinning the other teams' systems; classic Engineering Manager responsibilities.
- Getinge — ended 2024. Not shown as a year on the site.
- Euroclear Sweden — Program Manager — Aug 2024 – Dec 2025 (consultant). Evaluation, pre-studies and planning ahead of replacing the technical engine behind securities settlement; not described as having completed the replacement. Listed on the site as Euroclear, Program Manager, without the years on list views.

Nothing beyond those facts is added: no team names at Euroclear or Getinge, no headcount, no scope.

Education kept, in one sentence: a one-year systems engineering education, and SAFe Product Owner / Product Manager in 2024. The older certificate list (ITIL, MCP, pilot licence and similar) is left off. It does not help a buyer in 2026 decide.

### Products

- My Star Day / Min Stjärndag: `https://mystarday.app`, `https://mystarday.se`
- App Store: `https://apps.apple.com/app/id6774493098`
- Google Play: `https://play.google.com/store/apps/details?id=se.mystarday.app`
- Körpasset: `https://korpasset.se`
- Körpasset on the App Store: `https://apps.apple.com/se/app/korpasset/id6814100094`
- Körpasset on Google Play: `https://play.google.com/store/apps/details?id=se.korpasset.app`
- Körpasset’s own site: try free for 3 days; one-time payment with 24 months of access and no subscription; current price is shown at `https://korpasset.se`; gift cards at `https://korpasset.se/presentkort`. Papa Bravo does not state a Körpasset price amount. The site says that and links both stores.

My Star Day uses one cropped screen from the public marketing image on mystarday.app (the activity steps: where, who, how long, what happens next). Körpasset is set with its own line, “Övning idag. Frihet imorgon.”, as published on korpasset.se. Family quotes from the product sites are not reused.

## Left off on purpose

- Anonymous recommendations on the old homepage. The new site does not invent or carry testimonials.
- “Trusted by”, user counts, ratings, savings, revenue, transformation KPIs.
- Words that shrink the company to its headcount, or inflate it into a large firm.
- Pilot licence and historical technical certificates, in the main story.
- The lab games.

## Open before go-live

1. **Years on past roles.** Pontus has confirmed Getinge ended in 2024 and Program Manager at Euroclear Sweden in 2024–2025. The roles are on the site. The years are not. Do not put years back on older assignments unless he asks.
2. **Portrait.** No verified photo was in the repository or recoverable as a clean asset from the old site. None is shown. Add a real photograph later if wanted; do not use a stock portrait.
3. **Logo.** Drop a real logo in and replace `public/favicon.svg` if one should be used. Do not commission a new symbol without asking.
4. **Privacy copy.** `src/pages/privacy.astro` matches how the site behaves. It is not a lawyer’s privacy notice. Confirm log retention with the host.
5. **Contact form.** It only opens the visitor’s email app. There is no submission store. Add a provider later if mail-client sending is not enough, and update the privacy page in the same change.
6. **Analytics.** Cloudflare Web Analytics, cookieless, in the shared layout. No advertising cookie and no cookie banner. Google Analytics, Tag Manager and Meta Pixel are not loaded.
