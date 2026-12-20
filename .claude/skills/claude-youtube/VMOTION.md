# claude-youtube inside Vmotion

This file adapts the upstream skill to the Vmotion episode pipeline. When it
disagrees with a sub-skill, this file wins.

## Where each output goes

| claude-youtube output | Vmotion file | Field |
|---|---|---|
| Ideas / angle | chat, then `episodes/<slug>/` once chosen | folder name = kebab-case slug |
| Full script (`/youtube script`) | `episodes/<slug>/script.md` | annotated with cue tags below |
| Spoken text only | `episodes/<slug>/script.txt` | every tag, heading and note removed |
| Hook (`/youtube hook`) | first scene(s) of `storyboard.json` | `say` of the intro `[AVATAR]` |
| Shorts script (`/youtube shorts`) | `episodes/<slug>-short/` | its own folder, same structure |
| Thumbnail brief (`/youtube thumbnail`) | `storyboard.json` | `thumbnail: {headline, accentWord, kicker}` |
| Titles (`/youtube metadata`) | `storyboard.json` | `titles: [3 variants]` |
| Description, tags, hashtags, pinned comment | `storyboard.json` | `youtube: {description, tags, hashtags, pinnedComment, shorts}` |
| Chapters | `storyboard.json` | `chapter` on each scene (timestamps are computed after the voice exists) |

Never write timestamps by hand. `scripts/build_metadata.py` computes chapters
from the real, cleaned voiceover.

## Cue tags

Every paragraph of `script.md` starts with exactly one tag. Each tag becomes one
scene in `storyboard.json`, in order, and the paragraph's words become that
scene's `say`.

| Tag | Scene type | Use for |
|---|---|---|
| `[AVATAR]` | `avatar` | intro hook, key takeaways, section turns, outro. Keep all avatar scenes together at 20 to 30 percent of the words. One avatar block should run 4 to 20 seconds. |
| `[TITLE]` | `title` | chapter cards: a giant numeral plus a short headline |
| `[DIAGRAM]` | `diagram` | things and relations: systems, processes, timelines, family trees, causes |
| `[MANIM]` | `manim` | math, algorithms, graphs, geometry, morphing shapes, anything that must move exactly |
| `[STAT]` | `stat` | one number that matters |
| `[BULLETS]` | `bullets` | three to five short points |
| `[QUOTE]` | `quote` | a line from a source, with attribution |
| `[MEDIA]` | `media` | a screenshot, photo or screen recording the user uploads to `episodes/<slug>/media/` |

Write the visual intent after the tag so the storyboard step is mechanical:
`[DIAGRAM] Client -> API -> Cache (accent) -> DB` or
`[MANIM] BubbleSort (manim/sorting.py): bars swap, sorted region turns red`.

## Retention rules mapped to scenes

- 0:00 to 0:05 is an `[AVATAR]` hook or a `[STAT]`/`[MANIM]` cold open followed
  by the avatar within 10 seconds. No logo sting, no "hey guys".
- Change scene type at least every 20 seconds; that is the pattern interrupt.
  A wipe already plays on every cut.
- Re-hook with a short `[AVATAR]` around the 60 percent mark.
- Outro is an `[AVATAR]` of 5 to 15 seconds with one CTA.
- Budget 150 spoken words per minute (2.5 per second).

## Any genre

Nothing here is tied to tech. A history episode uses `[DIAGRAM]` for a timeline,
`[QUOTE]` for primary sources and `[MEDIA]` for archive scans. A finance episode
uses `[MANIM]` for curves and `[STAT]` for numbers. A cooking episode uses
`[MEDIA]` for photos and `[BULLETS]` for steps. Pick the channel template from
`templates/` as usual.

## What not to do

- Do not suggest AI-generated video, AI avatars, voice cloning or image
  generation for thumbnails. Every frame is rendered from code.
- Do not run or recommend the removed `execution/` scripts or any MCP server.
- Do not put cue tags, stage directions or `[PACING]` notes in `script.txt`;
  Rhubarb aligns the mouth to that file and the user reads it aloud.
