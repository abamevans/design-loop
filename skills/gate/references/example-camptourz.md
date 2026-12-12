# Worked example: CampTourz

A filled-in pass on a public product. The questions are the headings in [checklist.md](checklist.md). The scores use [scoring.md](scoring.md).

Read this as one pass on a product that was already live. The test was a watch on the existing map, so this run built no new screen. Do not copy that onto a product that does not exist yet. For a new product, test small is a thin version of that product unless the person picks a study. If they say they are the first tester, score the user question as a 1 they can accept. Record the accepted risk and move on. Do not keep asking for someone else.

**Product.** [CampTourz](https://camptourz.com) is a map-based guide where campers look at a real campsite before they book. The homepage heading is "See your campsite before you book it." The site says every campsite is shot on site: not a stock photo, not a rendering. The map, the site details, and the availability sit next to the 360-degree view. Reservation is a handoff: the page says Tourz helps you find the site and see it, and that reservations are completed on Recreation.gov. A note from the co-founder, Adam Evans, says the images are being shared for camping season.

**Bet.** Map-first coverage discovery, then the interactive 360, then the booking handoff. One job, in that order.

On the explore map, a camper can already filter with "Has 360°". The legend already splits "CampTourz 360° campground" from "Listed, not yet covered." Another list is campgrounds known on Recreation.gov that are not yet in 360 on CampTourz. [Cinder Hill](https://camptourz.com/campgrounds/cinderhill), on East Lake in Deschutes National Forest, Oregon, heads its sites with "91 of 106 in 360°." Opening a site offers "Drag to look around." Where a tour is missing, the product says so and offers "Request 360° coverage." Booking leaves the site through "Book on Recreation.gov."

The pieces are already public. They are separate controls. This pass asks whether a camper uses them in that order: stay with campgrounds they can see, open one site, look around, then leave to reserve. An unfilmed listing is a request for coverage, not a preview. Interactive 360 previews and map-first coverage are the same bet here. A reservation checkout on CampTourz would be a different bet. This pass leaves it alone.

**Date.** 29 November 2026. Evidence is what a stranger can see on the site. The counts in this pass are the ones printed there.

## Checklist

**Should this exist?**

People already choose a numbered site from a Recreation.gov listing and a campground writeup, then meet the shade, the neighbors, and the road in person. That is the workaround. CampTourz is a public attempt to move the looking earlier. The same gap is inside the product: the map has a filmed campground and a listing that is not covered yet, and Cinder Hill's heading is "91 of 106 in 360°," so part of that campground is still outside the tour. Score 1. The workaround is named. A named camper is not.

**Is the user real, or is it just you?**

Unknown. The person named on the pages used here is Adam Evans, co-founder, in the note. That is the builder. The header invites feedback. An invitation is not someone who did the job, said what failed, or paid for a fix. Score 0.

**Is it a real, frequent, painful problem?**

The miss is real. A site number does not show the things that make one site in a campground different from the next. Cinder Hill's own writeup puts shore sites, tent sites, and trailer sites in the same campground. That is the difference a 360 is for. How often a named person hits a bad site, and what it cost them, is unknown. Trips bunch into a season. A real problem with no count can still be a small test. It is not a reason to build a product. Score 1.

**Does it fit the product and strategy?**

The public job is seeing the site before you book. This bet is that job, done in one order, with the map, the 360, and the Recreation.gov handoff that are already on the site. It would commit us to keeping unfilmed listings out of the "I can preview this" path. A reservation checkout on CampTourz, a filming calendar, or a social feed would be a new job. Score 1. The fit is visible. The person who has accepted it in public is the builder.

**What is the smallest test?**

One path, one audience, one sitting, on the live explore map. One camper who is not the builder, with a real trip already on their mind. Ask them to choose a site they would book. Watch the order. Count three things: they use "Has 360°", or they otherwise stay with campgrounds the map marks as filmed; they open a site and drag the 360 before they choose; they can point at a listing that is not covered and say it is not a preview. Have Cinder Hill open as the filmed specimen: "91 of 106 in 360°." No new screen. No account. No coverage queue. Score 2. You could run it this week. This is smaller than an MVP. The test answers whether a camper uses the map, the 360, and the handoff in that order. It is not a small product.

**What is the minimum viable outcome?**

In that sitting, the camper opens the 360 before choosing a site, and they can point at a listing that is not covered and say it is not a preview. Score 2. That is a result you could sit beside and see. It is the success counterpart of the stop rule, not a product to ship.

**What would make us stop?**

After five sittings, stop if people choose from the campground name and the writeup and never open a 360. Stop if they cannot tell a filmed campground from a listing that is not covered, and that difference does not change the site they pick. Stop if the next thing they need is a reservation flow, an account, or a filming schedule. Score 2. Each of those is a result you could sit beside and see.

## Scores

| Question | Score | Evidence |
|---|---|---|
| Should this exist? | 1 | Workaround: a numbered site on a Recreation.gov listing, then the campground writeup. The map already separates a 360 campground from a listing that is not covered. No named camper. |
| Is the user real, or is it just you? | 0 | Unknown. The named person on the page is the co-founder. |
| Is it a real, frequent, painful problem? | 1 | Shore, tent, and trailer sites share one campground, and a site number hides that. Frequency and cost are unknown. |
| Does it fit the product and strategy? | 1 | Same job as the homepage. Reservations stay on Recreation.gov. Accepted in public by the builder. |
| What is the smallest test? | 2 | One camper, one sitting, on the live map. Three counts. No new screen. Smaller than an MVP. |
| What is the minimum viable outcome? | 2 | The camper opens the 360 before choosing, and can say an unfilmed listing is not a preview. |
| What would make us stop? | 2 | Five sittings with no 360 opened, or the coverage split does not change the choice, or the sitting needs an out-of-scope feature. |

## Outcome

**Test small.** The deciding question is "Is the user real, or is it just you?"

**Decider.** Adam Evans. He owns this call. He is the builder, so this name does not answer "Is the user real, or is it just you?"

It scored 0. One watch with a camper can still answer it. On this pass the test is that watch, so build nothing for it. That is because the map was already live. It is not the instruction for a new product.

If those sittings show that people do look in 360 and still cannot tell filmed from unfilmed, the next build is one change to the map. That change is still a test, with the same stop rule. Build it with /build-rules. Review it with /design-review. /ship-it is for a launch. This pass is not one.

Refused for this pass: accounts, a reservation flow, a coverage marketplace, a filming schedule, a second map.

## Fast lane

The work is a sitting, small and easy to undo, so it fits the two-minute fast lane. This file writes the full gate so the evidence is on the record. The score table is that lane at one line each, with the same verdict and the same decider.
