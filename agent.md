# Agent Notes — Underexpose Cinema Website

This file captures the current state, decisions, and how‑tos so you can continue from here without losing context.

## Environment
- Shell: zsh (Codex CLI)
- Filesystem: workspace-write
- Network: restricted
- Approvals: on-request
- Project type: Static site (HTML/CSS/JS)

## Key Files
- index.html — Single-page app markup
- styles.css — Global styles, layout, components
- script.js — Smooth scroll, tabs, deep-linking, footer year
- video.html — Fullscreen YouTube player (`?vid=<ID>&t=<Title>`, autoplay)
- links.txt — Video IDs and titles/subtexts (source of truth applied)
- instagram.txt — Member → Instagram mapping (parsed and applied)
- Photos/ — Team images as `Name.jpg` (used in Team section)
- BTS/ — Behind-the-scenes images for About carousel (1.jpg … 8.jpeg)
- logo.png — Navbar brand image (100px tall)
- hero.mp4 — Hero background video (muted, loop, inline)

## Information Architecture
1. Header/Nav (sticky)
   - Links: Services, Work, Clients, About, Team, Contact (Contact is a filled button)
   - Logo: 100px tall; header height ~120px
2. Hero
   - Full-bleed video background (`hero.mp4`) with dark overlay
   - Centered headline, subtext, and CTAs
3. Services
   - 2×2 grid (borderless). Clicking opens corresponding Work tab and scrolls to it
4. Quote
   - Centered filmmaker quote (Scorsese)
5. Selected Work (Tabs)
   - Tabs: Music Videos, Adverts, Documentaries (Documentaries is the default)
   - Layout: 1 featured card (spans full width) + 2 smaller (for Music). Ads/Docs currently have one featured card each
   - Hover overlay: dark gradient; left-aligned Title (bold) then Subtext
6. Clients strip
   - Dark horizontal strip with grayscale logo placeholders (inline SVGs). No section title
7. About
   - BTS image carousel (8 slides) behind text; stronger dark overlay for contrast; text centered and white
8. Team
   - Dark section; grid is responsive (4/3/2 columns)
   - Cards: square frames with grayscale → color on hover
   - Mobile lock: two media breakpoints lock card sizes (<=480px: 150px; 481–720px: 180px)
9. Contact
   - Centered CTA button + stacked email and phone
10. Footer
   - Centered © year + brand. Year auto-updates

## Current Content (applied)
- Background color: #eaeaed (CSS var `--bg`)
- Logo height: 100px
- Contact button: filled, aligned with nav
- Contact form URL: https://forms.gle/817ZS1mVMeZHEgAq9

### Work (from links.txt)
- Music Videos
  1) Yaad Haru — Produced by UE Cinema
     - ID: Yr0Z7c6DrsI (featured)
  2) Timi Bina — Produced by UE Cinema
     - ID: 6OwxfSysyMs
  3) Blue City 2.0 — Produced by UE Cinema
     - ID: m2Grt8KE77M
- Documentary
  1) Mother Rebika — Award Winning, Film festival selected documentary.
     - ID: aoQ-mhQdpqs (featured)
- Ad
  1) Vardan — Vardan Fertility Center
     - ID: Fe3He0f3ZUQ (featured)

### Team (from Photos/ and instagram.txt)
- Images used: Photos/[Name].jpg
- Members and links:
  - Bikash Gandarva — Cinematographer — https://www.instagram.com/b_gandharva/
  - Biken Karki — Editor — https://www.instagram.com/krkbiken__/
  - Dheeraj Adhhikari — Editor, Colorist — https://www.instagram.com/old_master__/
  - Niraj Sharma — Cinematographer — https://www.instagram.com/niraj743/
  - Nirikshya Ghatani — Location Sound Recordist — https://www.instagram.com/nirikshya_nirriii/
  - Prashant Yogi — Cinematographer — https://www.instagram.com/prashantuvwxyogi/
  - Sandesh Bhurtel — Director — https://www.instagram.com/sandesh_bhurtel/
  - Sumit Poudel — Cinematographer — https://www.instagram.com/poudel.sumit/
  - Shashwat Poudel — Designer — https://www.instagram.com/un.comfortably_dumb/
  - Sudil Dhital — Sound Designer — currently linked to company IG (no handle provided)

### About (BTS Carousel)
- Slides: BTS/1.jpg BTS/2.jpg BTS/3.jpg BTS/4.jpg BTS/5.jpeg BTS/6.jpg BTS/7.jpeg BTS/8.jpeg
- Timing: total 32s; delays per slide [0,4,8,12,16,20,24,28]s
- Overlay: dark gradient for legibility; white text with subtle shadow

## Behaviors (script.js)
- Smooth scroll for in-page anchors
- Footer year auto-update
- Tabs API
  - activateTab(targetId) toggles active tab and panel with fade-up animation
  - On page load, activates tab-docs if present
- Services deep-link to Work tabs (music/adverts/docs/photos→adverts)

## CSS Variables (styles.css)
```
:root {
  --bg: #eaeaed; /* page background */
  --fg: #111111; /* text */
  --muted: #6b7280; /* secondary text */
  --line: #e5e7eb;  /* hairlines */
  --subtle: #f7f7f8; /* light panels */
  --accent: #111111; /* buttons */
}
```

## Image Guidance
- Team images: Use square 800×800px for best results; frames are square with object-fit: cover
- Work thumbnails: YouTube previews https://img.youtube.com/vi/<ID>/hqdefault.jpg or custom poster images
- Hero video: Keep short and light (8–15s), H.264/AAC MP4; optional WebM fallback

## How-To / Maintenance
- Change Hero video
  - Replace `hero.mp4` at the root, or edit `<video>` in `index.html` under `#hero`
- Update Work videos
  - Edit anchors in `#work .tab-panel` with `href="video.html?vid=<ID>&t=<Title>"`
  - Update thumbnail backgrounds and overlay text inside each `.video-card`
  - To change default tab, set the `.tab.is-active` and ensure script activates same
- Add/remove a tab
  - Add a `.tab[data-target="tab-xyz"]` and a matching `#tab-xyz.tab-panel`
  - Hook a Services card via `data-open="xyz"` in the map (script.js)
- Update Team
  - Put images in `Photos/Name.jpg`
  - Update name/role text in `#team` and member IG links in the `<a>` tag
- About BTS
  - Add/remove slides by editing the `.carousel` children in `#about`; update nth-child animation delays if count changes
- Contact
  - Replace the Google Form link in the Contact section

## Open Questions / Next Steps
- Replace Clients placeholders with real logos and/or links
- Confirm Sudil’s Instagram handle (and any others)
- Decide if Music should also be single-card like Ads/Docs or keep 1+2 layout
- Optional: SEO enhancements (title/description review, OG image), favicon set, sitemap/robots
- Deployment: Netlify/Vercel/Cloudflare config (redirects if needed), asset optimization

---
This document is meant to be the living handoff. If you need a deeper changelog (per-file diff) or deployment notes, I can append those here.
