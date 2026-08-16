# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Plain static HTML/CSS/JS. No build step, no framework — chosen for the fastest
possible load on mobile data and because the page has no routing, login,
booking flow, or CMS to justify one.

## Users

Households in Kannur, Kerala. Roughly 25–55, homeowners and renting families,
often the woman of the house or an adult son/daughter arranging help for
parents. Comfortable in English but not impressed by it — Malayalam is the
mother tongue and the phone conversation will happen in Malayalam.

What they actually worry about, in order:

1. **Who is coming into my house?** This is the whole ballgame. Strangers in
   the home is the anxiety that stops the booking.
2. Will they show up when they said?
3. Will the price change once the work starts?
4. What if something breaks or the work is bad?

The design answers these in that order. Named faces, real ratings, "Verified
Friends", "Trained Professionals", "Warranty Backed" — these are not decoration,
they are the argument.

## Product Purpose

HomiGo is Kannur's first organized home services company. This site is a
single-page lead-generation landing page. It is **not** a booking app, a
marketplace, or a dashboard.

Tagline: **A Friend to Every Home**

The one job: to give customers more information on the company, show our good google reviews which does exist. We also need to show real photos of our work, before and after. We have to have the following list of services on the website: AC services, maid, deep cleaning, anual maintenance contracts, painting(soon). We also have to get the visitor to **message HomiGo on WhatsApp**. Secondary:
phone call. This is the entire commercial mechanic — leads arrive by
WhatsApp, are qualified in chat, and are scheduled manually. There is no
online booking flow, no account creation, no payment, no availability
calendar in v1. Do not invent one.

Success is a WhatsApp or phone click that converts into a scheduled visit,
qualified through a human chat, not through the page.

## Positioning

Kannur's first *organized* home services company — named, verified, trained
staff with warranty backing, versus the alternatives available to this
audience today: an anonymous informal worker found through word-of-mouth or a
classified ad, or an out-of-state app-based marketplace with no local trust
and no accountability if something goes wrong. The claim a neighbouring
product can't truthfully copy is the combination of *organized* (verified,
trained, warrantied) and *local* (Kannur specifically, Malayalam-fluent,
"your neighbour" — not a national platform that happens to operate here).

## Operating Context

- **Mobile is the product.** Assume the large majority of traffic is a phone
  on mobile data. Design mobile-first and treat desktop as the adaptation.
  Test the 360px width seriously.
- **Performance is a trust signal.** Slow, janky pages read as unprofessional
  to this audience. Keep the page light, lazy-load below-fold imagery, no
  heavy animation libraries.
- **Local, not global.** Kannur specifically. Say the place name. A national
  or pan-Indian tone loses the "your neighbour" advantage entirely.
- The phone conversation that follows a WhatsApp/call click happens in
  Malayalam; the page itself is in English but should not read as foreign or
  corporate.

## Capabilities and Constraints

Consequences of the WhatsApp-first mechanic for what the page must do:

- A WhatsApp CTA must be reachable from every viewport position. Sticky
  bottom bar on mobile, persistent header button on desktop.
- Every section ends by laddering back to that CTA. A section that informs
  but does not convert is a section that needs a reason to exist.
- `tel:` link on the Call button. `https://wa.me/<number>?text=<prefilled>`
  on the WhatsApp button, with a prefilled message that names the service if
  the user clicked from a service card (e.g. "Hi HomiGo, I'd like to book AC
  Service").
- Track clicks on both CTAs. Leave a clearly-marked hook for analytics; do
  not wire a specific provider.

Services offered, in display priority order: Deep Cleaning · House Maid ·
AC Service · Annual Maintenance Contracts · Painting (coming soon). Each
needs a card with an icon or photo, a one-line description in plain
language, and a WhatsApp CTA
that prefills that service name. Painting is not yet bookable — its card
shows a "Coming Soon" state and the WhatsApp CTA sends an interest message
rather than a booking request.

Real Google reviews exist for HomiGo and real before/after photos of
completed work exist; both should be shown on the page. Neither the review
text/ratings nor the photo files have been supplied to this file yet — build
the components structured to hold them and mark the placeholder content
clearly (see Evidence on Hand).

Out of scope for v1: online booking, payments, login, pricing tables, blog,
multi-page routing, CMS, chat widget (WhatsApp *is* the chat), cookie banner
beyond what's legally needed.

## Brand Commitments

Voice: warm, neighbourly, direct. The brand is a friend, not a vendor. Short
sentences. Concrete nouns. Speak the way a trusted local person speaks.

Write: "Someone you'd trust with your keys." "We'll be there at 10, not
'sometime in the morning'."

Never write: seamless, revolutionize, empower, unlock, elevate, cutting-edge,
one-stop solution, hassle-free, we're passionate about. No exclamation marks
in headings. No em-dash-heavy corporate rhythm.

Two logo files are provided (dark-on-light and light-on-dark); light-on-dark
is used on teal surfaces, dark-on-light everywhere else.

v1 page order is settled: Header → Hero → Services → Why HomiGo → Reviews →
Service area → Final CTA → Footer. A "How it works" section was built and
then removed by explicit decision — do not re-add it. An "Our Work"
before/after section (with placeholder imagery) was also built, then removed
"for now" — unlike How it works, this one is expected to come back once real
before/after photos exist; the reusable `.media-placeholder` CSS component
was kept for that purpose rather than deleted.
The hero leads with the positioning line ("Kannur's first organized home
service") rather than a giant "HomiGo" wordmark; the wordmark instead gets
its large moment in the Final CTA section, paired with the tagline, as the
page's closing brand beat. Every literal mention of "HomiGo" anywhere on the
page — logo, headings, button copy, badges, footer — renders in Poppins
Bold; this is a deliberate, confirmed exception to DESIGN.md's banned-fonts
list, scoped to the brand name itself. All surrounding copy and headings
stay on the committed Bricolage Grotesque / Instrument Sans system.

## Evidence on Hand

- Reference screenshots exist for **layout and section order only** (hero
  with floating-review-card treatment over staff photo; lower page with a
  reasons/testimonials/final-CTA sequence). Their visual language is
  explicitly rejected — see DESIGN.md anti-references. Do not treat them as
  visual authority.
- Two logo files provided (dark-on-light, light-on-dark).
- Photography (staff, interiors, before/after work) is real but **not yet
  supplied as files**. Do not substitute stock imagery — use clearly-marked
  placeholders at correct aspect ratios with descriptive `alt` text already
  written, so real images drop in without a layout change.
- Four real Google reviews are in hand and live on the page (`assets/reviews.csv`
  is the source): Safuvan, Maseer, Sneha, Shahraza — all 5-star, all about
  cleaning/deep cleaning. No reviewer locality was supplied, so none is shown.
  No AC Service or House Maid reviews exist yet; do not fabricate
  service-specific quotes to fill that gap — add real ones as they come in.
  The hero's aggregate rating is confirmed real: **4.8** from our customers,
  rated on Google. No specific homes-served count is claimed (the earlier
  "120+" figure was an unconfirmed placeholder and has been removed).

## Product Principles

1. **The CTA is the product.** Every section either builds trust toward the
   WhatsApp/call action or it doesn't belong on the page.
2. **Trust is earned in a specific order.** Who's coming into my house →
   will they show up → will the price hold → what if it goes wrong. Design
   and copy answer these anxieties in that sequence, not in whatever order
   is visually convenient.
3. **Local beats generic, always.** Kannur, Malayalam-adjacent warmth, and
   "your neighbour" framing outrank any pan-Indian or global SaaS instinct.
4. **Performance is part of the brand promise.** A slow page contradicts
   "someone you can trust to show up on time." Lightness is not a
   nice-to-have.
5. **Never invent what isn't real yet.** No fabricated testimonials, ratings,
   or photography — placeholders are honest about what's missing until real
   assets arrive.

## Accessibility & Inclusion

No product-specific accessibility requirement beyond general web standards
has been established. General contrast, touch-target, and motion standards
are recorded in DESIGN.md.
