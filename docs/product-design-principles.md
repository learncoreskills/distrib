# Design principles (living guide, v1.1 draft, owner: ux-expert)
First draft by the specialists from the constitution, vision and existing activity reviews. Changes bump the version and are recorded in the autopilot changelog.

1. **Exercise first.** A child does something within one tap of opening an activity; no lesson walls (constitution I).
2. **One renderer per item type.** Items use shared components and design tokens; no one-off styles (ux-expert VETO).
3. **Tap targets ≥ 44 px**, visible focus, keyboard path, `prefers-reduced-motion` honoured.
4. **Meaning is never by colour alone**; pair colour with shape, icon or text. Contrast ≥ AA.
5. **Pre-readers get audio/pictorial cues**; text prompts follow `docs/autopilot/rubrics/reading-level.md`.
6. **Feedback explains why**, immediately, in a calm tone; wrong answers never punish. Right/wrong is shown by icon + text + tone, never by motion or colour alone, and has a reduced-motion path (one shared feedback component).
6a. **Focus is never lost.** After each action focus lands on a sensible next control; every move can be undone; containers announce their contents to screen readers. No infinite motion on tap targets (WCAG 2.2.2).
7. **Kid zones are quiet and closed**: no ads, links out, trackers or network calls (constitution IV).
8. **Phone first**, then tablet and desktop; layouts must work at 360 px width.
9. **Parent and teacher views are separate from the kid flow** and reachable behind an adult gate.
