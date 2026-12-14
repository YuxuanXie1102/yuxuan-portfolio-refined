# Portfolio motion integration

Based on the confirmed V3 handoff and original prototypes supplied by Yuxuan Xie.

- Curtain build paths copied from portfolio-transition-final-175.html, preserving panel counts, -24° diagonal plane, order, cubic-bezier(.72,0,.24,1), 750 ms close and 1000 ms open. Four modes and two two-colour palettes (brick red and teal) are independently sampled. No transition text.
- Hero projection and pressure/hover equations copied from portfolio-orbit-hero-selected-preset.html; controls replaced by the approved constants (65 pressure, 75 depth, 40 second rotation, 24 second ±10° tilt, 80% hover gain).
- Original user portrait displayed through an SVG circle crop; no synthetic portrait or facial edits.
- Fonts served locally with their supplied license files. Satoshi for body, Bagnard Sans for content headings, Oleo Script Swash Caps for art headings/name, League Gothic for short labels/buttons/orbit.
- Original inspiration: Motion/Lab Curtain Transition Pack (https://motionlab.one/library/curtain-transition-pack), React Bits Text Pressure/Circular Text. No Motion/Lab paid source included. AI assisted integration, responsive styling and debugging under the user's design direction.
- Reduced motion skips transition panels and freezes orbit/deformation. Original case-study images, lightbox, carousel and separate Work/About pages retained.

- Internal HTML routes reuse one persistent curtain overlay and replace page content while fully covered. Destination documents, images and scripts are prefetched; page listeners are aborted on departure. This removes the full-document unload/rebuild flash. Direct URL visits remain independent pages.
- Original cream page surfaces are preserved; only the curtain transitions exclude cream. All top bars use #A34840 with cream text/buttons.

## Homepage V7 integration
- Larger orbit portrait and Oleo name; brand blue #93D5D3. Cream page surfaces retained. Curtain palette stays the independent red/teal pairs, excluding cream.
- Home: Hero → centered Selected Works → five alternating hanging polaroid rows (BiteClub, I’m Fine, three placeholders) → Star Trail / View More Works → Contact. Removed duplicate homepage About section; independent About page remains.
- Scroll Reveal uses the approved trigger preset: 60%, 800/1000/1350ms, delays 0/200/300/400ms, 30px rise, once. Home below hero and About only; details, Works and Contact remain directly visible.
- Star Trail V3 motion functions reused with constant 340px/s cap, 620px tail, 28s text orbit, 1.05s unfold and finish lock. Smooth path extended from two to five measured rows, around content and through row gaps. Full ropes preserved, clips aligned using stable positions. RAF/observer/events cleaned on route departure. Reduced motion and keyboard access expose the final link.
- Contact links scroll directly to the current page footer, without a curtain.
- Browser preview verification was unavailable because the browser origin approval check timed out twice; script syntax, document assets and structural checks completed instead.

- Fixed homepage link reveal class collision: reveal-link no longer inherits the full-viewport .detail dialog position/inset/z-index rules.

## Scroll synchronization refinement
- Star position directly maps current scroll reference to distanceAtY; no velocity, speed cap or delayed catch-up. Final unfold/arrival lock and 28-second lettering remain.
- Header starts its three-second deadline on the first scroll away from the top. Repeated scrolling does not restart it. Top hover, navigation interaction, keyboard focus and returning to the top still reveal it.
- Home project copy expanded with purpose, core experience, medium and individual responsibilities in English and Chinese.

- Twin stars: mirrored left/right vertical routes, synchronized directly to scrolling; only converge in the empty space below the final row, then unfold into the shared Works button. Both retain dashed trails and completion lock.

- Star Trail paused at user request: removed both stars, SVG trails, ring lettering, unfold animation and animation loop. The ordinary Works button now uses the shared once-only scroll reveal. Rope alignment remains.

- Restored approved 28-second ring lettering and button unfold, with no stars/trails. Scroll reveal now triggers at 80% viewport height (previously 60%), retaining once-only visibility and existing timings.

## Editorial C / compact bridge integration
- Based on portfolio-hero-c-compact-bridge.html and approved C3 header. Preserved actual portrait, text-pressure/orbit settings, project copy/routes, Bagnard Sans and language persistence.
- C artwork and original layered scroll fade reused; fresh aqua blends into cream through a compact 80–104px desktop / 64–80px mobile bridge. Text-only marquee, no demo controls.
- Header uses name/subtitle, central portfolio/year label, cream slashes and double rule. Existing three-second hide behavior, navigation and language button remain.
- Recent decisions override older handoffs: no Star Trail, ring CTA retained, reveal at 80%, Contact scrolls without curtain, transition palettes exclude cream.

- Hero decoration correction: upper frame line moved down within the artwork; aura merged into the portrait SVG at identical 210/170 center coordinates to eliminate responsive offsets. Decoration strength set to 90%.

- Interactive decoration update: upper frame raised slightly (118 SVG units); right outline stars moved inside it. Portrait aura stars respond to pointer/focus with a capped six-unit nudge. Added differently sized clickable stars in lower-page gutters with small shifts/scales, keyboard support and reduced-motion handling. Existing CTA ring stays intact.

- Ambient stars: independent slow drift on portrait and lower-page stars, varied phases and durations. Increased gutter stars with randomized spacing and sizes up to 46px; hover/click transforms remain separate. Reduced-motion disables ambient movement.

- Lower stars moved into isolated negative stacking layer behind text/images; randomized across 5–91% width, with opacity reduced to 16%. Portrait stars unchanged.

- Removed hero frame/corner/tick lines, sweeping orbital background lines, and bottom metadata rule row. Portrait circle/lettering, ambient stars and ticker retained.

- Restored hero frame, sweeping background lines and bottom metadata row at user request; floating background stars unchanged.

- Collapsed navigation now retains a 7px red lip and small gently bobbing cream chevron. Hover/click reveals it; existing three-second deadline remains. Lifecycle cleans up hint and observer.

- Navigation hint simplified to a red chevron on transparent background; small floating motion and reveal behavior retained.

## Works exhibition integration (V7)
- Replaced clothesline index with ticket, postcard and envelope collections. Retained V7 opening/closing animations, viewport background interpolation, gentle scroll settling and cyclic project switching. Mobile close controls show only ×.
- Shared header/nav hint/Contact and real BiteClub/I’m Fine routes retained; existing previews without case studies are explicitly marked coming soon. Actual project thumbnails replace illustrative stand-ins for the two finished case studies.
- Prototype controls and illustrative navigation/dialog removed. CSS scoped to exhibition to protect other pages; script listeners, observers and scroll animation cleaned on route exit.

- Removed Works header spacer: exhibition fills the viewport behind fixed nav. Increased final collection-to-Contact space. Hero bridge stays original aqua at rest, resets exactly at scroll zero, and settles gently to hero/Selected Works boundaries after gestures near them.

- All Works collections now share scroll fade/rise regardless of open state. Removed expanded-state opacity/transform bypasses; reduced-motion remains supported.

- Visual collection footer clearance now explicitly matches in open/closed states. Work navigation auto-hides after inactivity even at scroll zero; other pages retain always-visible navigation at the top.

- Fixed SPA route body-class synchronization, the root cause of Works header spacer appearing on internal navigation. Restored scroll-driven spatial hero gradient (solid aqua at rest), removed ticker hover pause and persistent Work active underline.

- Replaced separate hero/bridge/works colour paints with one shared scroll-driven background, eliminating the hard seam at every intermediate progress value. Hero stays aqua at zero and the shared canvas becomes cream while entering selected work.


Project details V1: isolated presentation for BiteClub and documentary only. Shared brand colours and fonts; upright image spreads, API and flow tabs, keyboard access, captioned lightbox, one-time reveals, direct PDF/project links, unobtrusive back-to-top. Original bilingual content retained as backing data. Figma raw assets exported from the two supplied process documents; existing redacted API evidence retained to avoid exposing raw credentials. Preview checked at desktop and 390px with no horizontal overflow.
