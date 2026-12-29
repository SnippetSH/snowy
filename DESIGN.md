---
name: Snowy
description: One page for a quiet snowman-building game, set on the game's own snow by daylight.
colors:
  paper: "oklch(95.5% 0.010 258)"
  paper-2: "oklch(91.5% 0.016 258)"
  paper-3: "oklch(87% 0.022 258)"
  shade: "oklch(78% 0.042 257)"
  shade-ink: "oklch(22% 0.045 260)"
  ink: "oklch(25% 0.045 260)"
  ink-2: "oklch(38% 0.05 258)"
  muted: "oklch(47% 0.04 258)"
  rule: "oklch(84% 0.02 258)"
  accent: "oklch(72% 0.175 50)"
  accent-2: "oklch(76% 0.16 52)"
  focus: "oklch(62% 0.2 48)"
typography:
  display:
    fontFamily: "Nanum Pen Script, cursive"
    fontSize: "clamp(3.5rem, 5vw + 1.5rem, 6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0"
  headline:
    fontFamily: "Nanum Pen Script, cursive"
    fontSize: "clamp(2.75rem, 3.2vw + 1.4rem, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.02
  wordmark:
    fontFamily: "Nanum Pen Script, cursive"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1
  note:
    fontFamily: "Nanum Pen Script, cursive"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.15
  title:
    fontFamily: "Nanum Pen Script, cursive"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.1
  lead:
    fontFamily: "Gowun Dodum, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "clamp(1.125rem, 0.35vw + 1rem, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Gowun Dodum, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Gowun Dodum, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  code:
    fontFamily: "ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "0.92em"
rounded:
  frame: "6px"
  control: "999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
  3xl: "96px"
  gap-columns: "32px"
  gutter: "56px"
  section-gap-s: "120px"
  section-gap: "152px"
  container: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-2}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "48px"
  button-quiet-hover:
    backgroundColor: "{colors.paper-2}"
  play-toggle:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "44px"
  play-toggle-hover:
    backgroundColor: "{colors.ink-2}"
  scene-frame:
    backgroundColor: "{colors.paper-3}"
    rounded: "{rounded.frame}"
  find-note:
    textColor: "{colors.muted}"
    typography: "{typography.note}"
---

# Design System: Snowy

## Overview

**Creative North Star: "The Snowfield by Daylight"**

The page is the game's own snow at midday. Its only grounds are lit snow and snow in shadow, both measured from the owner's captures, and everything laid on them comes from the game itself: the captures as pictures, and two toolbar items cut out of capture 1 (the coal pieces beside the last picture's caption, the twig in the footer), set down like things put down for a moment while building. Nothing is painted or invented.

The page reads like pencil on a photograph. Heads and notes are in Nanum Pen Script, running text in Gowun Dodum, and the copy keeps the game's soft 해요체 ("눈이 와요", "Snowy는 눈을 굴려 혼자 눈사람을 만드는 1인칭 게임이에요."). It is calm, light, and warm only where the carrot orange is. The page refuses the game-site default of a dark trailer hero, feature tiles and a store-badge row, and the owner's bans hold: no sky-blue gradient, no emoji, no row of three equal cards, no glassmorphism, no glow, no drawn snowmen, no slogans.

The composition is three bands, lit then shaded then lit, closed by a one-row colophon. The shade band carries the middle of the page as a committed ground, not a tint.

**Key Characteristics:**
- Two measured grounds (lit snow, snow in shadow) and a deep shadow-blue ink; one carrot-orange signal.
- Handwritten Korean display face for heads and notes; a gentle rounded sans for reading.
- Real toolbar props, slightly rotated and few: coal beside one quiet handwritten caption, a twig by the footer wordmark.
- Owner captures in softly rounded frames on an asymmetric 12-column grid.
- Flat: no shadows, depth comes from the lit/shade band change.

## Colors

Every colour comes from the captures: snow in light, snow in shadow, the shadow taken down to ink, and the carrot from the toolbar.

### Primary
- **Toolbar Carrot** (oklch(72% 0.175 50), about #f87e28): the filled download button only, plus link-underline hover tint and text selection wash. Its hover lift is **Carrot in Sun** (oklch(76% 0.16 52)). Carrot text on paper is never used; the button carries ink text.
- **Carrot Ember** (oklch(62% 0.2 48)): the focus outline on lit snow.

### Neutral
- **Lit Snow** (oklch(95.5% 0.010 258), about #ecf0f7): the page ground for the first and last bands and the colophon.
- **Packed Snow** (oklch(91.5% 0.016 258)): hover wash behind the quiet button, and the ground under code in release notes.
- **Snow Bank** (oklch(87% 0.022 258)): the wash inside capture frames before the image paints.
- **Snow in Shadow** (oklch(78% 0.042 257), #a7b9d3): the middle band ground and the empty play-video frame. Measured as the bluest decile of snow pixels in captures 1 and 2 (oklch(67% 0.061 257), #7d97bb), then calmed to 0.042 chroma and lifted to 74%, then 78%, at the owner's request; Deep Shadow Ink on it reads at 8.7:1.
- **Shadow Ink** (oklch(25% 0.045 260)): headings, wordmark, button text. In the shade band text uses the slightly deeper **Deep Shadow Ink** (oklch(22% 0.045 260)), which also becomes that band's focus colour.
- **Soft Ink** (oklch(38% 0.05 258)): lede, masthead link, secondary links, quiet button border.
- **Faded Ink** (oklch(47% 0.04 258)): file names, version line, release dates, colophon line, and the handwritten yard caption.
- **Hairline** (oklch(84% 0.02 258)): 1px rules above the version line and between release notes, and the 2px left edge of a quoted line in a note.

### Named Rules
**The Measured Colour Rule.** A new colour enters only when it is measured from a game capture or an in-game item; nothing is picked by taste, and a measured colour is adjusted only in lightness and chroma, on its measured hue, at the owner's request.

**The One Carrot Rule.** Carrot orange marks the download, or on `/play` the button into the game, and nothing else that fills space. Links may take it only as an underline on hover.

**The Committed Shade Rule.** Snow in Shadow is a full-bleed band ground, used at full strength, never thinned into a tint or turned into a gradient.

## Typography

**Display Font:** Nanum Pen Script (fallback cursive), weight 400 only with font synthesis off, a pencilled hand that makes every head read like a note written on a photo.
**Body Font:** Gowun Dodum (fallbacks Apple SD Gothic Neo, Malgun Gothic, sans-serif), a soft rounded sans for everything a visitor reads in full. Korean text uses `word-break: keep-all`; heads balance, paragraphs wrap pretty.

### Hierarchy
- **Display** (400, clamp 3.5rem to 6rem, line-height 1): the one hero line, "눈이 와요", on a single line with nothing beside it.
- **Headline** (400, clamp 2.75rem to 4.5rem, line-height 1.02, 13 to 14ch measure): band heads such as "눈사람 세울 자리를 찾아서".
- **Wordmark** (400, 2.25rem, line-height 1; 1.5rem in the colophon): "Snowy" in the pen face.
- **Note** (400, 1.25rem, line-height 1.15, balanced, Faded Ink): the one handwritten caption under the yard capture, "집 근처에 첫 눈사람을 꾸밀 만큼의 아이템이 숨어있어요". Deliberately quiet: it whispers under the picture rather than competing with the head.
- **Title** (400, 2rem, line-height 1.1): the place name under a capture, standing alone ("얼어붙은 분수", "노천 온천", "따뜻한 방").
- **Lead** (400, clamp 1.125rem to 1.375rem, line-height 1.55, 32ch): the one-line description under the hero and the band lede.
- **Body** (400, 1.0625rem, line-height 1.6, 65ch max for plain paragraphs): captions, platform notes.
- **Label** (400, 0.9375rem): file names, version line, release dates, colophon.
- **Code** (system monospace, 0.92em, on Packed Snow with a 4px corner): inline code and code blocks inside release notes only.

**The Pencil and Print Rule.** The pen face writes heads, notes, names and the wordmark; the sans writes anything longer than one line and every control. Buttons never use the pen face.

## Layout

A centred container (1320px max, 56px gutters, 24px under 60rem, 18px under 40rem) holds a 12-column grid with 32px column gaps (16px under 40rem). Placement is deliberately uneven: the hero line spans 7 columns with the lede and downloads in columns 8 to 12; in the shade band the head takes 7 columns, then the fountain capture takes 8 columns across two rows, and the hot-spring and bedroom captures (the bedroom is the page's only warm interior) stack in the last 4 columns, one per row, so the pair is exactly as tall as the fountain and the three captions share a bottom line; the download band puts the yard capture, its caption and the release notes in 7 columns and the download copy in columns 9 to 12.

On desktop (from 60.0625rem) the shade band is exactly one screen: `min-height: 100svh`, content centred vertically, 64px block padding, a one-line head across columns 1 to 9, the fountain frame keeps the full column width and is capped at `100svh - 360px` (on short screens the cap crops it, holding the fountain's snowman at 50% 40%). The stacked pair has no aspect ratio of its own there: each frame fills what its row leaves after the caption and crops to it, the hot spring held at 50% 55% (the lantern) and the bedroom at 50% 25% (the bed under the window). Under 60rem the three return to their own ratios (1148:792, 1280:800, 840:787) in one column. Photos are sized by the screen's height so the band never spills.

The play-video frame spans the container at the screen's remaining height (clamp 300px to 680px of `100svh - 390px`) so the first viewport holds the frame, the hero line, both downloads and the web note; under 60rem it falls back to 16:9. Section rhythm is 120px for the shade band below desktop and 152px/120px around the download band (80 to 104px under 60rem, 64 to 80px under 40rem). The download section is at least one screen tall (`min-height: 100svh`) and carries `scroll-margin-top: calc(64px - 152px)` (there is no root `scroll-padding-top`), so an anchor jump or glide to #download lands with its content 64px from the top and no shade band showing. Below 60rem every grid collapses to one column and the download copy moves above its picture and notes; below 40rem buttons go full width.

Spacing steps are 4, 8, 12, 16, 24, 40, 64 and 96px.

## Elevation & Depth

Flat. There are no shadows anywhere; depth comes only from the change of ground between lit snow and snow in shadow, and from the photographic depth inside the captures. Capture images carry a 1px inset outline of ink at 10% so their edges hold against a ground of similar value.

**Shadow Vocabulary:** none.

**The Daylight Rule.** Light falls on the page the way it falls on the yard: the only way to make something sit back is to put it in the shade band, never to lift it with a shadow or glow.

## Shapes

Two radii. Picture frames (captures, play-video frame) use a gently softened corner (6px); every control is a full pill (999px). Lines are 1px hairlines only: above the version text and between release notes. Toolbar props are unframed cut-outs, each rotated a few degrees as if dropped (coal -3deg, twig 12deg), decorative only (`alt=""`, `aria-hidden`, no pointer events).

## Components

### Buttons
Soft pills, one filled, one outlined.
- **Primary (download for Windows):** Toolbar Carrot fill and border, Shadow Ink text, Gowun Dodum 1.0625rem, 48px tall, 24px side padding. Copy reads "Windows 다운로드". Hover moves to Carrot in Sun; active nudges down 1px; focus is a 2px Carrot Ember outline offset 3px. The same Windows download keeps the filled style both in the hero and at the close; while no release exists the hero shows a single filled "다운로드 안내" pointing to #download.
- **Quiet ("macOS 다운로드", and all unavailable states):** transparent with a Soft Ink border and Shadow Ink text; hover adds a Packed Snow wash and an ink border.
- **Unavailable:** rendered as a quiet pill with `aria-disabled`, 0.55 opacity, not-allowed cursor, and no hover or press response; copy "Windows 준비 중" / "macOS 준비 중".

### Links
Inherit colour with a 1px underline at 0.2em offset. Masthead and secondary links sit in Soft Ink with a 40% underline; hover turns the text to Shadow Ink and the underline to carrot. The masthead holds two of them side by side in the same style: "웹에서 플레이" / "Play in browser", which opens the web version's page (`/play`, `/en/play`), then "다운로드". The game needs a keyboard and mouse, so the first is hidden under 40rem and wherever touch is the main pointer.

### Web note
Two short lines in the body face and Soft Ink, 16px under the hero downloads: the first links to the web version's page in Shadow Ink, the second says saves can be moved between the web and the app. Hidden where the masthead's web link is. How to move a save ("세이브 옮기기") sits under the platforms in the download band.

### Language switch
A small pill at the right end of the masthead, after the download link: "EN" and "KO" on Snow Bank, the current language filled with Shadow Ink and set in Lit Snow, the other in Soft Ink with a Packed Snow wash on hover. It is the trailer picker's shape in the page's own light. Each half is 44 by 36px and a plain link (`aria-current` on the current one): Korean lives at `/`, English at `/en`, so it works without scripts and each language can be shared by its address. On a version page it keeps the version (`/0.8.0`, `/en/0.8.0`). Both pages share one layout (`components/HomePage.tsx`) and differ only in copy (`lib/copy.tsx`).

### Play-video frame (signature)
A 6px-rounded frame across the container holding the owner's 20 s trailer, re-encoded to 1600x900 at 30fps as AV1 WebM with an H.264 MP4 fallback (each `<source>` names its codec, so browsers without AV1 take the MP4) and a first-frame poster; `object-position: 50% 30%` keeps hats in view in the wide frame. It is muted and looping and plays only when visible and when reduced motion is off. The whole frame is one button that pauses and resumes it (labelled "영상 멈춤" / "영상 재생"); while paused a 72px round ink play mark sits in the centre. The button is hidden when scripts do not run. With no footage the frame is an empty Snow in Shadow wash.

### Capture frame
Owner captures only, in a 6px-rounded frame on a Snow Bank wash with fixed aspect ratios, captioned by a pen-face place name only.

### Prop caption (signature)
The coal pieces, scaled to 0.75em at 0.8 opacity, sit 8px before one handwritten caption in the Note style, 12px under the yard capture. One prop, one true fact, kept quiet so the picture leads.

### In-page glide
The masthead "다운로드" link, and the hero "다운로드 안내" button while no release exists, glide to #download instead of jumping: 380 to 650ms scaled to distance (0.25ms per px), on a cubic in-out curve that speeds up then settles, honouring the root's `scroll-padding-top` and the target's `scroll-margin-top`, so it lands exactly where a native anchor jump would: the download content 64px from the top. Under reduced motion it jumps instantly; a wheel or touch during the glide stops it where it is. On arrival it pushes the hash and moves focus to the section (`tabIndex={-1}`) without a second scroll. Without scripts it is a plain anchor.

### Scroll settle
Squares up near-misses at band edges. When scrolling stops (140ms idle) within 72px of a settle edge, the page eases there in 220ms on a cubic out curve: the shade band (`data-settle="edges"`) offers its top at the screen top and its bottom at the screen bottom, and #download (`data-settle="top"`) offers its top. It never pulls from further than 72px, runs only on desktop with a fine pointer, is off under reduced motion, waits while a glide runs, and stops on wheel, touch or any key.

### Release notes
Under the yard picture in the download band's left column: a pen-face head "릴리스 노트" in the Title style, then one disclosure per recent release (up to five, newest first, empty notes skipped) separated by hairlines. The summary is the tag in tabular figures, an optional title in Soft Ink and the Korean date in Faded Ink label size; hover softens it to Soft Ink. The body is GitHub's sanitised release HTML in the body face (1.0625rem, line-height 1.65, 62ch, Soft Ink), with its headings at 1.25rem in Shadow Ink, code in the Code style, 6px-rounded images, and two label links closing each note: "이 버전 페이지" and "GitHub에서 보기".

### Version page
One release at its own address (`/0.8.0`, `/en/0.8.0`; `components/VersionPage.tsx`), made to be shared when a version goes up. `/v0.8.0` redirects to it, and `/latest` and `/en/latest` lead to the newest one. All on lit snow, three parts divided by hairlines:
- **Head:** "Snowy 0.8.0" in the Display style over its date in columns 1 to 7; both downloads, their sizes and, on an older version, a link to the latest one in columns 8 to 12. The buttons always give this version's own files.
- **Notes:** the head "릴리스 노트" in the Headline style in columns 1 to 4, and the open note in columns 5 to 12 at Lead size (line-height 1.7, 62ch, Shadow Ink) with its headings in the Title style.
- **Other versions:** previous and next version on the left, the way back to the game's page on the right.

An unknown version or address shows "찾는 페이지가 없어요" in the Display style with links home and to all versions. If GitHub can't be read, both buttons lead to that release's page on GitHub instead.

### Web version page
`/play` and `/en/play` (`components/PlayPage.tsx`), one screen on lit snow. Columns 1 to 5 hold the title in the Display style (Headline size in English, to stay on one line), the lede, four short facts (what you need, the first time, saves, and that the web version trails the app, with both current versions) and one filled button to the game (`PLAY_URL` in `lib/site.ts`); columns 6 to 12 hold the fountain capture. Where touch is the main pointer, a line asking to open the page on a computer takes the button's place.

### Colophon
One row: twig prop and small wordmark, "Made with Godot" (marked `lang="en"`) in Faded Ink, and three links pushed right: the bug report (GitHub Issues), the repository, all versions.

## Do's and Don'ts

### Do:
- **Do** take every new colour from a capture or in-game item, and keep Snow in Shadow (oklch(78% 0.042 257)) at full strength as a band ground.
- **Do** keep carrot (oklch(72% 0.175 50)) for the filled download control, with Shadow Ink text on it.
- **Do** write heads and one-line notes in Nanum Pen Script at weight 400, and everything longer in Gowun Dodum.
- **Do** set props cut from the game sparingly beside handwritten text, rotated a few degrees, decorative and hidden from assistive tech.
- **Do** use only the owner's captures as pictures, in 6px-rounded frames.
- **Do** move the page only with the in-page glide (380 to 650ms, cubic in-out) and the scroll settle (220ms, cubic out, within 72px), always off or instant under reduced motion and stopped by wheel, touch or keys.
- **Do** write Korean copy in the game's soft 해요체 and English copy just as plain and quiet, change both together, and state only true facts from the game.

### Don't:
- **Don't** use a sky-blue gradient, emoji, glassmorphism, glow, or promotional slogans.
- **Don't** lay content out as a row of three equal cards; keep placement asymmetric on the 12-column grid.
- **Don't** draw snowmen or other game objects in SVG or illustration; show the game's own pictures.
- **Don't** add box shadows; depth comes from the lit and shaded grounds.
- **Don't** use carrot orange as text, as a band ground, or on more than the download control.
- **Don't** set buttons or running text in the pen face, or synthesize bold in it.
- **Don't** use CSS `scroll-snap` for band edges; it was tried and dropped because it trapped wheel scrolling.
