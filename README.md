# Slate — public profile page

A single-page public profile for **Slate**, a fictional team note-taking app. React + TypeScript + Vite. No backend; data is mocked inline in [`src/data.ts`](src/data.ts).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint     # eslint
```

## Design rationale

**Direction: calm, editorial, Notion-true.** Restraint was the whole brief, so the page leans on three systems instead of decoration.

**Visual hierarchy — the intended eye path:**

1. **Name + avatar.** Largest type on the page (34px), top of the column. Identity reads first.
2. **Follow.** The one solid-ink button. Every other action (Message, tags, links) is quiet, so the single filled shape is unambiguously the primary action.
3. **Notes.** The substance — an editorial list separated by hairlines, titles at 20px.
4. **Streak.** A muted raised panel. Present, but it never competes with the writing.

**Type — all-sans, one family.** [Geist](https://vercel.com/font) carries everything; hierarchy comes from **size and weight only**, not from a second display face. Dates and meta use Geist Mono to set them apart without color. (No Inter/Roboto — quiet but not generic.)

**Color — ink only.** Warm off-white paper (`--paper`) + near-black ink (`--ink`), with two soft/faint ink tints for secondary text. No accent hue, no gradient, no shadow. The "accent" is just solid ink on the Follow button. A retuned dark theme follows `prefers-color-scheme`.

**Spacing — one scale.** A 4 → 64px step scale (`--s1`…`--s8`) drives every gap and pad, so the vertical rhythm is consistent rather than ad-hoc. Body copy is held to a ~52ch measure.

**Motion — almost none.** A single staggered fade-up on load (profile → streak → feed), disabled under `prefers-reduced-motion`. Hover states only on cards and buttons. Over-animation is worse than none.

## Edge cases

**Done well — the empty notes state.** [`EmptyState`](src/components/EmptyState.tsx) is a designed, centered state (em-dash mark + reassuring copy), not a bare "no notes" string. To see it, swap the import in [`src/App.tsx`](src/App.tsx):

```ts
import { profile, streak, notesEmpty as notes } from './data'
```

**Also handled:**

- **Missing / broken avatar** → initials monogram. [`Avatar`](src/components/ProfileHeader.tsx) falls back when `avatarUrl` is absent _and_ on image `onError`. `avatarUrl` is intentionally omitted in the mock data; `initials()` also handles single-word and empty names.
- **Long titles & snippets** → clamped to two lines with `-webkit-line-clamp`. The third mock note has a ~200-char title to prove it.

**What I'd do next (out of scope here):**

- **No bio** → drop the block (or a one-line "No bio yet" in faint ink) rather than leave a gap.
- **Long unbroken tag list** → tags already wrap; at scale, cap visible tags and show a `+N` overflow chip.
- **Many notes** → "Load more" / pagination, and virtualize past ~100 items.
- **Loading** → text-block skeletons matching the note layout to avoid layout shift.
- **One-character / very long names** → tighten avatar initials and let the name wrap; cap at two lines.

## Structure

```
src/
  data.ts                  mock profile, streak, notes (+ empty variant) and types
  lib/format.ts            initials, relative dates, compact counts
  components/
    ProfileHeader.tsx      identity, follow/message, avatar fallback
    StreakPanel.tsx        14-day activity grid
    NotesFeed.tsx          list + empty-state switch
    NoteCard.tsx           one note
    EmptyState.tsx         designed empty state
  App.tsx                  composition
  App.css                  page styles
  index.css                fonts, tokens, light/dark themes
```

## Q&A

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
