# Scope and timeline

## The job

A camper on [camptourz.com](https://camptourz.com) can still tell an available site from a reserved one, and can still open a 360, after the color and border pass, in dark and in light, on a phone and on a desktop.

## Stage

Release. Campers hit this pass on the public site. It is not a prototype, and it does not use the prototype lines. The roughness, promise, and first-fix lines do not apply, so they are not here.

## In this release

1. Component color in `css/style.css` and `css/admin.css` comes from the semantic tokens (`--bg`, `--ink`, `--surface`, `--line`, `--line-strong`, `--green`, `--action-primary`). The hex lives on the custom properties.
2. A border that is the only edge of a control clears 3:1 on the surface behind it, in the dark theme and the light theme.
3. Photo and map chrome keep backdrop blur. `.btn-secondary`, which sits off the photo, is a solid raised surface, ink, and a `--line-strong` border.
4. Campfire (`--action-primary`) is the primary action. Emerald (`--green`) marks availability and 360 status.
5. The home page holds together at 390px wide and at 1440px wide.

## Out of this release

- A theme toggle. The `data-theme` selectors are already in the stylesheet. No control sets them. System preference is the switch.
- Moving every padding and font-size onto the scale. The scale exists (`--space-1` through `--space-8`). The file still has raw lengths. That is a later pass.
- Booking. The camper finishes the reservation on Recreation.gov.
- Admin behavior past the shared tokens. `css/admin.css` uses the same palette and the same border colors. This packet does not review admin workflows.
- The dormant schematic map. It is the fallback drawn when real pins are absent.

## Date

- Target date: the pass that is live on camptourz.com. This packet was checked on 29 Nov 2026.
- What "on this date" means: a camper can open the home page, read the hero, and use Explore the map, in production.
- What slips the date: a blocker in [triage.md](triage.md). A fast-follow does not.

## Smallest proof

Open the home page, open Explore, open one campground, read an available day, and open one 360. The color pass does not add an analytics event. A new event would collect a field this release does not need.

## Visible fix

Left open. This packet is not signed.

| What we heard | What we changed | When it shipped |
|---|---|---|
| Not yet. |  |  |
