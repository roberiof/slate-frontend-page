**What design direction did you go for, and why?**
Minimal / editorial — "Notion-true." The brief was restraint, so hierarchy comes from type size, weight, and spacing instead of color, borders, or shadow. Calm reads as confident; a profile for a writing tool should feel like the writing.

**What references or inspirations shaped your decisions?**
Notion's own profile/doc pages (warm off-white paper, near-black ink, generous measure). The streak is lifted from Duolingo — the idea of a visible daily run you don't want to break — restyled into a quiet 14-day grid. Editorial blogs (a single sans, hairline dividers between entries) over dashboard UIs.

**What did you decide not to include, and why?**
Color accent, gradients, shadows, icon set, second display font, cover banner, tab nav. Each adds noise without adding signal. One solid button beats five outlined ones — the eye needs a single target.

**Walk me through one design decision you went back and changed.**
Nothing changed direction mid-build — the restraint brief was clear enough that the first pass and the final are the same intent. The only adjustments were tuning (spacing scale, ink opacities for the streak levels), not reversals.

**What would you do with another 4 hours?**
Stand up a small backend — or at least a thin server — so the profile, notes, and streak load from an API instead of inline mock data, with loading skeletons that match the note layout to avoid layout shift. Then: real keyboard-nav + focus pass on the note list; designed no-bio and tag-overflow (`+N`) states; a note-detail route; tune dark-mode ink contrast.

**What part of this are you least happy with?**
The Message button is a dead end — visually balances Follow but does nothing. Either an inline composer or cut it; right now it's decoration, which the rest of the page earns the right to avoid.
