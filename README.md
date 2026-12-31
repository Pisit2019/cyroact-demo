# CYROACT — Cycloidal Gearbox 3D Configurator

Free, browser-based 3D configurator for cycloidal gearboxes. Adjust the geometry,
inspect every part, animate the drive, and export STL / 3MF / STEP / DXF / SVG / G-code — all computed
locally in the browser with WebGL. No install, no account, no backend.

**Live demo:** https://cyroact.com/
**Mirror:** https://cyroact-demo.pages.dev/

## Features

- Parametric single-stage cycloidal drive: pin circle Ø, pin count, eccentricity,
  housing size, disc count, print clearance, and more
- 68 individual parts with a searchable list (`/` focuses search), per-part parameter
  panel, visibility toggles, and hover tooltips on every control; parts are shown
  as an indented folder tree under each group (Output, Reduction, Input, Auxiliary)
  with a vertical guide line, and compact mode nests bearing components one level
  deeper like a file explorer
- Pick parts right in the 3D view: hover for a blue glow + name tooltip, click to
  select (amber glow, sidebar/panel follow, empty click deselects), `I` or the
  floating bar to Isolate, Reset part to defaults, and `Ctrl+Z` to undo the last
  change (works in Section / X-ray mode too)
- Works on phones and tablets: below 900 px wide the parts list becomes a slide-in
  drawer (`☰ Parts` button, or `/` to open and focus search; close with `×`, `Esc`,
  or a tap on the backdrop), the toolbar, readout, Controls panel and part action
  bar reflow to fit the screen, and the 3D view fits the model to portrait displays
  automatically — tap a part to select it, same as clicking on desktop
- Standard ball / needle bearing catalog sizes (6902, 6810, HK series)
- Mode 1 (inverted, housing rotates) and Mode 2 (output rotates) with live animation
- Share any configuration by URL — values are stored only in the link fragment
  (`#p=...`), never sent to a server; quick Share / Export / Help buttons sit over
  the 3D view
- Export grouped by purpose: 3D printing (STL, STL per part, 3MF), CAD / mesh
  (OBJ, GLB), STEP assembly (single-file AP214 of all visible parts, written in
  pure TypeScript — no CAD kernel needed), screenshot, and CNC G-code / BOM
  under CAM. A **2D profiles (DXF / SVG)** folder exports flat cutting profiles
  for every cycloidal disc, the active housing and six flat plates (output
  flange, output/input flange plates, motor input flange plate, output/input
  end plates) as **DXF R12** or **SVG** (one ZIP, in mm, layered `OUTLINE`,
  `PROFILE`, `BORE`, `HOLES`, `STEP` — `STEP` marks depth steps, counterbores
  and partial-depth holes, detailed per part in the ZIP's `README.txt`) — nominal
  geometry only, so add kerf compensation in your CAM. A **STEP mode** dropdown
  picks the STEP geometry: *Analytic B-rep*
  (true planes / cylinders / spheres / tori, smooth in CAD — default) or
  *Faceted mesh* (every face a triangle, works for any mesh, but the full
  assembly is ~500 MB and takes ~30–40 s); the choice is remembered in this
  browser only
- Interface in 12 languages — English, ไทย, 简体中文, 日本語, 한국어, Español,
  Français, Deutsch, Português, Русский, العربية, हिन्दी — chosen from the 🌐
  button in the quick-action bar (saved in the browser; first visit follows the
  browser language), plus dark sidebar, keyboard shortcuts, section / x-ray /
  explode views, and a `?` quick-guide dialog (mouse, shortcuts, parts, export)
- Custom 3D background colour under **Display ▸ Background color**: click the
  colour swatch or type any `#rrggbb` hex value; it applies live and is saved
  in this browser only (not in workspace files or share links)
- Workspace ▸ **Examples** dropdown: load a ready-made setup in one click —
  Default 9:1, FDM print (0.3 mm hole clearance), Mode 2 (output rotates),
  Two discs (higher torque), Robotic arm (current build) or Robot dog joint
  (GO-M8010-6, 6:1 ≈ 1:6.33, Ø92.5 × 42.3 mm); it also shows
  *Custom / current settings* once you tweak anything, and loads through the
  same undo / share-link / autosave path
- **Analysis ▸ clearance & interference analyzer**: rigid-body geometric check of
  16 fits — cycloidal disc ↔ housing pins/stator swept over 72 crank phases,
  axial disc stack, output pins and hole depth, shaft fits, bolt pattern and
  screw clearance, flange/adapter holes — labelled OK / Warn / Fail / Skipped
  with minimum gap and worst phase; click a row to select the part in 3D, and
  download the report as CSV (UTF-8). Nominal geometry only — tolerances,
  thermal effects and elastic deformation are not included
- **Engineering ▸ preliminary calculator**: live-force, Hertz line-contact
  stress (hardened steel–steel or steel–bronze), bearing loads/speeds and
  ISO 281 L10 rating life for six bearing groups, plus a rough efficiency
  estimate with low/high band. Preloaded SKF catalog C ratings (61802 / 61902
  / 6002 / 6202 / 61809 / 61810) apply only when bore × OD × width match
  exactly; override C per size or reset to catalog values. Inputs and overrides
  are saved in this browser only (not in share links), update live, and are
  translated into all 12 interface languages. Preliminary estimate only — not a
  substitute for FEA, supplier verification, or certification
- Accessibility: landmark roles and labels on every region (skip link to the
  Controls panel, live status announcements, labelled controls), visible focus
  rings, full keyboard support for the X/Y/Z view triad (Tab to it, arrow keys
  to pick an axis, Enter / Space to snap, Esc to clear), a focus trap + focus
  restore in the mobile parts drawer, larger touch targets on coarse pointers,
  and instant camera snaps with animations disabled under
  `prefers-reduced-motion`
- X/Y/Z axis-view triad (bottom-left of the 3D view): hover to see the view name,
  click any axis to smoothly snap the camera to that view (keyboard: focus it and
  use arrow keys + Enter / Space)
- Feedback & Comments page (`/feedback/`, linked from the sidebar footer, Help
  dialog and the Theory page): visitors can leave public feedback in a threaded
  comment box powered by [Giscus](https://giscus.app) + GitHub Discussions on
  this repository. The main viewer stays fully offline — only the feedback page
  loads the Giscus widget from `giscus.app` (MIT). Posting requires a GitHub
  account; comments are public and can be moderated on GitHub.

## Preset configurations

The same presets are available in the app under **Workspace ▸ Examples**, and as
direct links:

| Preset | Link |
|---|---|
| Default 9:1 (N = 10, Ø80 pin circle, Ø108 housing) | https://cyroact.com/ |
| FDM print — 0.3 mm hole clearance | https://cyroact.com/#p=eyJ2IjoxLCJwIjp7InByaW50X2NsZWFyYW5jZSI6MC4zfX0 |
| Mode 2 — output rotates | https://cyroact.com/#p=eyJ2IjoxLCJwIjp7Im1vZGVfZmlnIjoxfX0 |
| Two discs — higher torque | https://cyroact.com/#p=eyJ2IjoxLCJwIjp7Im51bV9wbGF0ZXMiOjJ9fQ |
| Robotic arm — current build | https://cyroact.com/#p=eyJ2IjoxLCJwIjp7ImNsZWFyYW5jZSI6MCwicmFkaXVzX3R3byI6MjQsImZsYW5nZV9oaWdoMDIiOjUsImlucHV0X2lubmVyX2JlYXJpbmciOjgsImlucHV0X2hpZ2h0X2JlYXJpbmciOjUsIm9mZnNldF9kcml2ZV9oaWdoMDEiOjUsIndpZGVfb3IiOjMwLCJ3aWRlX2hpZ2h0Ijo1LCJlbmRfcGxhdGVfaGlnaHQiOjEwfX0 |
| Robot dog joint — GO-M8010-6 (N = 7, 6:1 ≈ 1:6.33, Ø92.5 × 42.3 mm) | https://cyroact.com/#p=eyJ2IjoxLCJwIjp7IlJkIjoxNy4xLCJwIjo0LjMsIm91dHB1dF9waW5zIjoyLjYsInNsZWV2ZV9vdXRlciI6OSwib2Zmc2V0X291dGVyX3BpbnMiOjYsImUiOjEuNywiTiI6NywiZCI6OC42LCJob3VzaW5nX3BpbnMiOjIuNiwiRCI6NjguNSwib3V0ZXJfaG91c2luZ19yYWRpdXMiOjQ2LjI1LCJyYWRpdXNfb25lIjoxMiwicmFkaXVzX3R3byI6MjEuNCwib2Zmc2V0X2RyaXZlX291dGVyIjoxMC4zLCJ3aWRlX29yIjoyNy44LCJob2xlX3JhZGl1cyI6Mi4yLCJib2x0X2NpcmNsZSI6NDIuMywiZnBfb3V0X2hvbGVfcGl0Y2giOjE1LjQsImZwX291dF9ob2xlX3JhZGl1cyI6Mi4xLCJmcF9vdXRfdGhpY2tuZXNzIjo2LjEsImZwX291dF9yMTRfZGVwdGgiOjEuNywiZnBtaV9yMjQiOjIwLjYsImZwbWlfcjIiOjEuNywiZnBtaV9iY2QiOjcuMywiZnBtaV9oaWdoMDEiOjQuMn19 |

The Robot dog joint preset approximates the Unitree GO-M8010-6 joint actuator
(official size 96.5 × 92.5 × 42.3 mm including connector protrusion, reduction
ratio 1:6.33, 23.7 N·m peak torque) inside the viewer's round cycloidal
envelope: Ø92.5 × 42.3 mm, N = 7 → 6:1 (the closest integer cycloidal ratio).

## Theory

How the cycloidal profile, contact normal, and reduction ratio are derived:
https://cyroact.com/theory/

## Feedback

Tried the viewer? Leave a comment or read what others said:
https://cyroact.com/feedback/

Comments live in the public
[GitHub Discussions](https://github.com/Pisit2019/cyroact-demo/discussions)
of this repository (category **Announcements**, one thread per page, created by
the [Giscus](https://giscus.app) app). A GitHub account is needed to post or
react; you can also open Discussions directly if the widget is blocked.

## Third-party notices

Bundled open-source licenses: [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt)

## Notes

This repository contains the built static site only. The viewer is a single
`index.html` plus a hashed JS bundle; everything else is static assets.
