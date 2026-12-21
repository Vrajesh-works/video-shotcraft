---
name: product-card-progressive-assemble
summary: A detail card builds itself as if fields were being scraped one by one. A "fill cursor" jumps ahead; image, title and category pill pop in in turn; the original price appears and is then struck through and demoted while an accent-colored new price springs out; body text is revealed line by line with a highlight block sweeping left to right; color swatches light up and the button fills. The whole card does an extremely slow scale push-in throughout.
use_when: Capability showcases of product / item detail pages; the main shot for "structured extraction", "auto-fill" and "data grows by itself" narratives
duration: about 5.7s (172f@30fps)
energy: medium (many small events packed in a row, no single burst; the push-in keeps a sense of progress)
---

## Intent
If a detail card simply fades in, the viewer only sees "there is a card". Field-by-field placement turns the card into a **form being filled in**: each field arrives in its own time, and the viewer's attention is led through the card's information structure once: where the image is, where the title is, where the price is, where the body highlights are. The price strike-through demotion is the only semantic event in the piece (not "appearing" but "changing"), so it is placed at the most prominent spot in the middle.

## Motion core
(Demo: porcelain-white look, native 1920 coordinates; the 1520x840 detail card takes 79% of the frame width, and the product is vmotion itself: a studio shot with the logo in it, with the title Vmotion and the selling points and swatches all its own)
- The field schedule uses 30fps frame numbers directly: the cursor arrives at image 8 / title 20 / pill 30 / price 42 / body 76 / swatches 96 / button 114, and fields start settling 2f after the cursor arrives. Within a group the interval is 3f (pills, body lines, swatches), between groups 10-20f: the density of the intervals is the information grouping.
- Fill cursor: a cobalt 2.5px outline box + 6px soft outer glow + a small AUTOFILL tag, using an asymmetric in-out (`cubic-bezier(.4,0,.2,1)`, 6f) between two adjacent field boxes to interpolate position and width/height at once; at the end it tucks into the button (ease-in 8f fade-out). This is the only light effect in the piece.
- Skeleton slots: before a field lands, its slot holds a light gray skeleton bar, which fades out with progress when the field lands: "the form is being filled", not "elements are appearing".
- Two kinds of landing: `rise` (moves up 10-26px + 6px to 0 blur-to-focus fade-in, expo-out 14f) for the image / title / price / body; `pop` (physical spring damping 13, scale 0.4 to 1 with one visible overshoot) for pills and swatches. Small pieces pop, large pieces rise.
- Price demotion at f62 (hold 18f after $449 fully lands): within 6f in one window "scale 1 to 0.46 + turns gray + a 9px strike-through draws across from the left", and from f63 the cobalt new price Free (Apache-2.0 open source) settles by spring (damping 14) from 1.18 to 1, with the OPEN SOURCE chip sliding in at f69.
- Marker highlight: a cobalt 16% underlay block `scaleX 0 to 1` (origin left), starting at f86 / f90 for 6f each, faster than field landing, reading as "the pen just swept across".
- Button: the ink-black base color fills from left to right over 12f starting at f116, and the label fades in at f122.
- Whole-card breathing: `scale 1 to 1.035` (asymmetric in-out) spread over 0-132f; entrance 0-14f scale .96 to 1 + moves up 30px; the last 40f hold still.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Field schedule | Cursor 8/20/30/42/76/96/114, landing +2f | 3 frames between fields of the same kind and 10-20 frames across kinds; making everything evenly spaced reads as a mechanical roll call |
| Cursor jump | 6f, swift in-out, box shape morphing in sync | Under 4f reads as a flash; above 10f the cursor drags behind the field and "grabbing ahead" turns into "selecting after the fact" |
| Single field travel | 14f expo-out | Travel far longer than the in-group interval means several fields in a group move at once, and the picture "surges" rather than "taps" |
| rise offset | 10-26px (by font size) | Large titles move more, small text less; above 40px it fights the sense of direction of the whole-card push |
| pop | Spring damping 13, 0.4 to 1 | Pills and swatches are small so overshoot will not hit neighbors; using pop on large pieces looks cheap |
| Price demotion point | f62 (hold 18f after the price lands) | Time must be left to "see the original price first"; right after landing it reads as having always been the discounted price |
| New price spring | damping 14, 1.18 to 1 | The only scale-and-rebound event in the piece; lower damping shakes twice and fights the strike-through for attention |
| Highlight sweep | 6f, `scaleX` from the left | 5-6f is marker speed; above 12f it reads as a background color gradient and not a stroke |
| Whole-card push | `scale 1 to 1.035`, 0-132f | Spread over 4.4s it is pure breathing; above 8% the card hits the frame |

## Known pitfalls
- The field boxes (cursor landing points) are hardcoded absolute coordinates: after changing font size or copy, update the box in the `F` table too, or the cursor box will not enclose the field.
- The last field settles at about f128, after which about 1.3s has only a very slow push: this gives the viewer time to read the whole card, so do not cut it as a bug.
- The three body lines are hardcoded `white-space: nowrap` with no wrap (34px, line width at most 700px). Longer copy (or other languages) overflows the card edge, so for production the font size and line length must be re-matched.
- The new price and the discount chip are absolutely positioned (x estimated from the width of the 112px bold digits); changing the number of digits in the price means re-laying them out, or the chip overlaps the text.
- The content is vmotion's sample fill (the $449 struck out to Free, the selling-point copy, the brand four-color swatches; $449 is just an illustrative original price), and the field structure itself is the reusable part. After switching to real product data the number of fields often changes, and the schedule's intervals must be re-laid by the new field groups.
- The highlight's start (f86/90) is 8-9f later than its line starts landing (f78/81); changing a line's landing time must change the highlight too, or you get "highlight first, text after".
- `BLUE` (cobalt) is the only hue source of the whole card (cursor + new price + chip + highlight); to change the brand color change the look's accent, and everything else is neutral.

## Reference implementation
demos/ui-entrance/product-card-progressive-assemble/
(ProductCardProgressiveAssemble.tsx)
