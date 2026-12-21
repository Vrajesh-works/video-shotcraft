---
name: document-typewriter-reveal
summary: A full-page, properly typeset document window floating in a dark field "writes" itself out behind the cursor, the sidebars follow, history entries drop one by one into the track, and the camera pulls back from an oblique close-up of the title to the full window
use_when: Document / report / notes style feature shots; the beat with the highest information density
duration: 150f (about 5s, including the history-list-stack tail and the slogan hold)
energy: low-medium (highest information density, so settle the rhythm and let the viewer read the text)
tags: ui-entrance
---

## Intent
The viewer will read every word on screen clearly, and this shot's persuasiveness rests entirely on "the document is real". Typewriter-style writing turns a static page into "a document being written out", and history entries dropping into the sidebar add the time depth of "continuous output".

## Motion core
- Content blocks are written in on the beat, two at a time: the page-color mask anchored on the right narrows left to right, with an accent-color caret riding the reveal front
- After the wipe completes, person-name @-mentions grow an accent-color background
- The left and right sidebars enter by a color patch retreating top to bottom, with an accent-color hairline on the inner edge growing along with the reveal and then fading away
- Tail segment (history-list-stack): 6 history entries drop one by one from above into the sidebar track, each drop paired with a pop
- The camera pulls from an oblique close-up of the title to the full window (both sidebars must be in frame), then tilts down slightly and moves up to leave the bottom for one line of slogan, with only a very slow push-in; the page is an app window floating in a dark field (rounded corners, bright edge, backlight, long drop shadow), not filling the whole screen

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Write-in beat | 20 blocks in pairs, pair g cue = 8 + g*4.4, 9f wipe per block, the last pair completes at ~57f (before the full-window settle at 64f) | Writing block by block would blow the budget: "block count x beat must be matched to the budget first" is the core arithmetic of this card, so calculate before writing |
| Writing technique | A background-color mask width 100% -> 0, bezier(0.4,0,0.6,1), the mask color taken from the measured color of the textured paper surface, over-covering on the right (title 120px; the block's measured width is shorter than the bold text's actual width, otherwise the last word leaks out); an accent-color caret 3px (one shade darker aurora purple + a same-color soft glow) follows only the newest block, rides only within the actual text width, and fades out 2f after writing; for 8f before the first block starts writing the pen tip blinks at the title start on standby | Several carets appearing at once gives it away immediately; there is only ever one "pen tip" |
| li bullets | The mask over-covers 28px to the left (::marker sits ~22px left of the text) | If the bullets are not over-covered they give it away early; typesetting details baked into the screenshot texture all need to be checked this way |
| @-mention | Starts 4f after the wipe completes, grows an accent-color background (aurora purple 0.4) over 8f, `mix-blend-mode: multiply` (the background lies above the textured text; normal blending would wash the name lighter); non-name headings are skipped | A highlight later than the writing reads as "key points being marked"; on the same frame it reads as a texture |
| Sidebar entrance | Left sidebar cue 54 / right sidebar cue 62, the color patch retreats top to bottom in 10f + a 2px accent-color line on the inner edge grows with the reveal and fades after 24f | Stagger the sidebars from the body text beat; entering at the same time they fight for the eye |
| History entries dropping in | 6 entries, cue = 66 + i*5 (scheduled 64f after the sidebar wipe completes), each drops in 9f; start -48px, bezier(0.2,1.15,0.3,1) with a light bounce, airborne shadow `0 12*air px 24*air px` | The entry geometry sits right under the entries already baked into the texture, with row heights aligned: entries redrawn in the DOM must line up strictly with the live entries in the texture |
| Stage | Aurora dark field: a ring of accent-color backlight behind the window (page space translateZ -40, following the window's perspective), a 0 0 0 1.5px bright edge all around + a 70px long drop shadow, a highlight along the top edge; the closing slogan is 84px in two parts (the second in the accent color) left-aligned to the window's left edge | A warm white paper surface in a cold dark field is like a lamp: the stage and the window must share one light direction, and the backlight must not overpower the paper |
| Camera | A hand-written 3D window camera (layout-level CSS zoom, Q2), monotone cubic Hermite spline expanded frame by frame: f0 zoom 1.42 / rotY -18 deg / rotX 8 deg (window top-left corner and stage light both in frame) -> f26 1.24 -> f64 full window 0.86 -> f104 0.74 + rotX 9 deg + move up 78px (bottom left for the slogan) -> f150 0.746 | An opening too close (>1.6x) leaves only the paper surface on screen, and the dark field and window edges are both invisible, reading as the original flat page; at full window both sidebars must be in frame (Q10) |

## Sound
In the writing segment pin keyboard.mp3 trimmed to ~50f (8 -> 57f) to cover the writing segment (the foley is strictly the same length as the action, S4); the 6 history entry pops fire every 5f with volume stepping down 0.40 -> 0.25 as distance attenuation (S2).

## Known pitfalls
- The mock content must be publication grade: product-native typesetting, text filling the page, the sidebars fully in frame (Q10). A perfunctory document at the "texture + slogan" level forces the whole shot to be redone
- Data compliance: real names of customers / members must never appear in the mock content (Q1)
- When the source page is a live data source (a collaborative document type), a full re-capture would wipe out the finalized textures: use an incremental script that refreshes only a single page and a single key
- The accent color examples (caret / @-mention / inner-edge line) are amber in the template video, and when adapting to a new brand all should be swapped to the target brand's accent color together

## Reference implementation
demos/ui-entrance/document-typewriter-reveal/DocumentTypewriterReveal.tsx (originally template/src/aifl/live/SceneWbr.tsx; for the typing sound effect see the SFX table in template/src/aifl/Main.tsx; in the template video this shot carries a weekly report document scene)
