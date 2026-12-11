# Legal Hero ad landing page mockups (edited per fact-check, Dec 4, 2026)

Mockups only. Nothing here is live, and nothing on golegalhero.com has been changed.

These are static HTML mockups of the **edited versions** of six Legal Hero Google Ads landing page drafts
(Google Docs in issadocs, Dec 4, 2026). The wording fixes from the fact-check are applied.
Lines that are **pending attorney review** are marked with a **yellow highlight** and an HTML comment
`<!-- PENDING ATTORNEY REVIEW: ... -->`.

Fact-check sheet: [Legal Hero Ad Landing Pages – Fact Check (Dec 4, 2026)](https://docs.google.com/spreadsheets/d/1M16sTpyThPAGxFwNwyg62ifAHpJQxHRSTUxJWGtfX8M/edit)

## Pages

| Page | File | Preview (raw.githack) |
|---|---|---|
| Index | index.html | https://raw.githack.com/issadocs/lh-ad-landing-mockups/main/index.html |
| Revised Homepage | homepage.html | https://raw.githack.com/issadocs/lh-ad-landing-mockups/main/homepage.html |
| 1) Estate Planning | estate-planning.html | https://raw.githack.com/issadocs/lh-ad-landing-mockups/main/estate-planning.html |
| 2) Petition to Determine Heirs | petition-to-determine-heirs.html | https://raw.githack.com/issadocs/lh-ad-landing-mockups/main/petition-to-determine-heirs.html |
| 3) Small Estate Affidavit | small-estate-affidavit.html | https://raw.githack.com/issadocs/lh-ad-landing-mockups/main/small-estate-affidavit.html |
| 4) Revocable Living Trust | revocable-living-trust.html | https://raw.githack.com/issadocs/lh-ad-landing-mockups/main/revocable-living-trust.html |
| 5) Beneficiary Deed | beneficiary-deed.html | https://raw.githack.com/issadocs/lh-ad-landing-mockups/main/beneficiary-deed.html |
| 6) Financial POA | financial-power-of-attorney.html | https://raw.githack.com/issadocs/lh-ad-landing-mockups/main/financial-power-of-attorney.html |

## Fact-check wording edits applied

- **Petition to Determine Heirs**, FAQ "What if an heir has died too?": "The petition lists the heir's date of death." is now
  "The petition lists the names and addresses of the people who claim through that heir." (RSMo 473.663.1(3))
- **Small Estate Affidavit**, H1: "Missouri Small Estate Affidavit: For Estates of $40,000 or Less" is now
  "Missouri Small Estate Affidavit for Estates of $40,000 or Less (After Liens and Debts)" (RSMo 473.097.1(1))
- **Small Estate Affidavit**, checklist: added ", or a refusal of letters." (RSMo 473.097.1(2))
- **Small Estate Affidavit**, publication (process step and bond FAQ): added "unless the court waives publication
  (in St. Louis County, publication is waived if more than a year has passed since death)." (RSMo 473.097.5; St. Louis County small estate packet 08-2025)
- **Financial POA**, "Missouri Requirements" and FAQ: "a power of attorney ends if you become incapacitated" is now
  "your agent's authority under a power of attorney is suspended if you become incapacitated" (RSMo 404.714.6)

## Landing page features

- Mockup banner at the top: "MOCKUP – not live – edited per fact-check Dec 4, 2026"
- `<meta name="robots" content="noindex, nofollow">` on every page; robots.txt disallows everything
- Above-the-fold "Request a Free Consultation" button linking to https://golegalhero.com/contact/
- Click-to-call links `tel:3148163081` (header, hero, CTA bands, closing section)
- Sticky mobile call bar (shown under 768px)
- Consultation forms are mockups: they do not submit anywhere
- Brand: Source Serif Pro headings, Poppins body; #222d3a, #18212b, #00a34b, #005aaa, gradient #008374 to #006a96, #f9f9f9
- Logos are inlined as data URIs (no image files)

## Reviewer notes (strip before publishing)

Every reviewer-only block uses a consistent pattern so it is easy to find and delete:

- HTML comments: `<!-- REVIEW-NOTE START -->` … `<!-- REVIEW-NOTE END -->`
- Class: `review-note`, with a dashed magenta border, a yellow inner edge, and a **REVIEWER NOTE** label
- A **Hide reviewer notes** / **Show reviewer notes** control (from `review-notes.js`) previews the page clean. The control itself stays visible. The choice is remembered for the tab in `sessionStorage`.

Yellow `mark.pending` highlights on fact-checked claims are not reviewer notes; they stay visible in the clean preview because they are part of the draft copy. Hours are no longer pending (confirmed Monday–Friday, 8 a.m. to 5 p.m.) and those highlights have been removed.

Shared form: `consult-form.js` auto-mounts every `[data-consult-form]` element. Set `data-form-id` (and, on the homepage, `data-live-shortcode`) on the mount point. The form does not submit anywhere.

## Status update (Dec 4, 2026 recheck)

- **Revocable Living Trust**, benefit "Incapacity planning. Your successor trustee can manage trust assets without a
  court-ordered conservatorship.": moved from Verified to **Pending attorney review** in the fact-check sheet (row 69), because
  RSMo 456.7-704 does not say a successor trustee manages trust assets without a court-ordered conservatorship.
  It is now highlighted yellow in revocable-living-trust.html.
- Row 95 (Financial POA, "your family may have to ask the court to appoint a conservator") stays **Verified**; source added: RSMo 475.010.
- Sheet totals now: 103 claims, 79 Verified, 5 Needs fix, 19 Pending attorney review.
- Base color: the hero sections and CTA bands use navy #222d3a.

## Revised homepage (Dec 7, 2026)

Mockup only. Nothing on golegalhero.com has been changed.

Built from the paste-ready section of the [Legal Hero Homepage Copy Revision](https://docs.google.com/document/d/1OID59ocPJ-El4CkOgA_52Esx-r8HPPoWzldoiz_WNTc/edit) Doc in issadocs.

- SEO title and meta, section headings and body copy follow that Doc.
- Short consultation form is a reusable component (`consult-form.js`), placed mobile-first near the top. It does not submit anywhere. Intended live redirect: `/thank-you/?form=home-top`, `form_id` `home-top`, notifications to info@golegalhero.com.
- Removed "Saved Millions," "2000 Clients Served," "our attorneys," and "expert" / "expert assistance." The Belinda C. testimonial is hidden, wording unchanged.
- Stats-strip Option A ("Attorney and CPA · Work directly with David · Free consultation") and Option B (no strip) are both on the page, labelled as pending David's OK.
- Footer includes the Missouri Rule 4-7.2(f) disclaimer and the Doc's "not legal advice" line.
- No prices.
- Preview: https://raw.githack.com/issadocs/lh-ad-landing-mockups/main/homepage.html (raw.githack, not rawcdn).

## Homepage and form updates (Dec 7, 2026, Issa's fixes)

Mockup only. Nothing on golegalhero.com has been changed. The copywriter is updating the homepage Doc to match these fixes.

- Footer service area: St. Louis City, St. Louis County, St. Charles County, Jefferson County and Washington County. "No Illinois" was removed.
- Hours are confirmed Monday–Friday, 8 a.m. to 5 p.m. Hours pending notes were removed from the homepage and from all six ad-page mockups.
- "Over 15 Years of Legal Experience" was removed from the Meet David heading. The remaining years-of-experience mention in the bio is marked pending David's bar admission year (Q10).
- "Licensed Missouri attorney and CPA" and every other CPA mention, including Option A of the stats strip, are marked pending an active CPA license.
- Business law is an open question (Q9), marked with a reviewer note at the nav, footer, and services spots — not recorded as a decision.
- The third-person personal line was dropped: "David enjoys triathlons, cooking (especially barbecue) and writing in the third person."
- On mobile, the full consultation form sits directly under the H1 (large and prominent; no button that scrolls to it). A reviewer note says the live build uses `[fluentform id="1"]` in that spot. Desktop still shows the form beside the hero copy.
- All six ad landing mockups now use `consult-form.js` in place of their previous top and bottom forms, each with its own `form_id` (`lp-estate-planning`, `lp-estate-planning-bottom`, and the same pattern for the other pages). Existing fact-checked copy and non-hours pending highlights are unchanged.

Preview: https://raw.githack.com/issadocs/lh-ad-landing-mockups/main/homepage.html (raw.githack, not rawcdn).


## Revised homepage (December 8, 2026)

Mockup only. Nothing on golegalhero.com has been changed.

Updated from a language and conversion review of the homepage, applied to the [Homepage Copy Revision](https://docs.google.com/document/d/1OID59ocPJ-El4CkOgA_52Esx-r8HPPoWzldoiz_WNTc/edit) Doc and to `homepage.html` / `consult-form.js`.

- Wording was revised for more natural American English, with a consistent Oxford comma, "Monday through Friday," and one CTA label: "Request a Free Consultation."
- Section order is hero (form under the headline on mobile), How David Can Help, mid CTA, Meet David, testimonials, bottom CTA, then the footer.
- On mobile, the sticky call bar is the only call button besides the form. The extra hero call button is hidden on phones.
- The mid CTA includes the office address, hours (Monday through Friday, 8 a.m. to 5 p.m.), and a Google Maps directions link. There are no reviews.
- Heirship is in the nav and the footer. Disclaimers appear once, in the footer. The thin "Work Directly With David" section is removed.
- A review recommended no stats strip; that is the default, with the toggle still in the reviewer notes.
- Testimonials, trust administration, and the footer email address are still on the page, pending David's decisions. Issa cut the "Success & Security" slogan on December 8.

- The meta description and hero subhead now put the name first: "David Koonce, a St. Louis estate planning attorney and CPA." The meta description is 153 characters.
- Issa confirmed on December 8 that the CPA license is active. The visible copy uses the CPA wording in the meta description, the hero subhead, and the About paragraphs. Pending-CPA reviewer notes and highlights are removed. Years of experience is still pending the bar admission year.
- Option A of the stats strip can now read "Attorney and CPA · Work directly with David · Free consultation." No strip is still the default, and the strip versus no strip is still David's choice.

## Trust strip approved (December 8, 2026)

Mockup only. Nothing on golegalhero.com has been changed.

- Issa approved showing the trust strip by default. The homepage mockup now shows "Attorney and CPA · Work directly with David · Free consultation" directly under the hero, with no toggle and no pending note.
- "Work directly with David" appears only in that strip.


## Blog post mockups (December 11, 2026)

Mockups only. Nothing on golegalhero.com has been changed. Every page has `<meta name="robots" content="noindex,nofollow">`.

Five new estate planning blog posts, built from the Google Docs in issadocs (text used as it stands; SEO title in `<title>`, meta description in `<meta name="description">`, FAQ JSON-LD in a `<script type="application/ld+json">` block exactly as given, and a visible FAQ section that matches it). The layout follows the Divi blog post template on golegalhero.com: navy top bar, white menu bar, navy title band with the H1, featured image, article body, then a navy footer. Styles are in `blog/blog.css` (navy #18212b, teal #007b7f).

| Post | File |
|---|---|
| Power of attorney | blog/power-of-attorney.html |
| Avoid probate | blog/avoid-probate.html |
| Medicaid / MAPT | blog/medicaid-mapt.html |
| Pour-over will | blog/pour-over-will.html |
| Special needs trusts | blog/special-needs-trusts.html |

Preview with raw.githack pinned to a commit SHA (never /main/, which caches stale files): `https://raw.githack.com/issadocs/lh-ad-landing-mockups/<full-commit-sha>/blog/<file>`.

Notes:

- The Docs give no byline or publish date, so the pages show none.
- Each page ends with the call box (tel: link plus a free consultation button) and the Missouri Rule 4-7.2(f) line in the footer. The Docs' own closing disclaimers are kept under the call box.
- Featured images are 1200x630 JPGs (about 80 quality). The GitHub connector used to push these files only handles text, so each page embeds its image as a base64 data URI, and the same JPG is stored as base64 text in `blog/images/<name>.jpg.b64`. To rebuild a JPG: `base64 -d blog/images/<name>.jpg.b64 > <name>.jpg`.
- The menu shows the top-level items only (no dropdowns), and the social icons are left out.

## CREDITS

Featured images are free-licensed stock (Unsplash License or Pexels License). Each page shows a small "Photo: Name / Source" credit under the image.

| Post | Photo page | Photographer | License | Alt text |
|---|---|---|---|---|
| Power of attorney | https://www.pexels.com/photo/elderly-couple-completing-documents-7477698/ | [Kampus Production](https://www.pexels.com/@kampus/) | Pexels License | An older couple sitting together at a table at home, going over paperwork and filling out a document |
| Avoid probate | https://unsplash.com/photos/a-family-poses-for-a-photo-outside-their-home-eaxQboEie_g | [leoon liang](https://unsplash.com/@leoonliang) | Unsplash License | Three generations of a family posing together in front of their home: two adults standing, a young child, and a grandmother seated |
| Medicaid / MAPT | https://www.pexels.com/photo/grandfather-and-grandson-talking-in-kitchen-10388742/ | [Ron Lach](https://www.pexels.com/@ron-lach/) | Pexels License | An older man and a teenage grandson talking over breakfast at a kitchen table at home |
| Pour-over will | https://unsplash.com/photos/elderly-couple-reviewing-documents-at-home-hnRs_icKhCI | [Vitaly Gariev](https://unsplash.com/@silverkblack) | Unsplash License | An older couple seated on a living room sofa, reading through documents together |
| Special needs trusts | https://unsplash.com/photos/a-young-woman-with-down-syndrome-laughing-CsYKGc-H8-Y | [Brooke Balentine](https://unsplash.com/@brookebalentine) | Unsplash License | A young woman with Down syndrome laughing warmly against a red wall |
