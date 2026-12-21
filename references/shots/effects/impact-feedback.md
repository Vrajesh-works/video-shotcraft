---
name: impact-feedback
summary: two hit-feedback forms: hit-counter (combo count: hit-stop + damage numbers + combo counter pop) and anime-impact (anime impact frames: negative + speed lines + chromatic aberration)
Use for: the "instant of the hit" when an element lands/collides: give slam-ins and hard stops a game-grade feel; pick the form by intensity ladder
duration: n/a (an element-level technique that rides on the landing action; the frames each form takes are in the parameter table)
energy: high (an instantaneous impact)
---

## Intent
An element slams into place without a moment of "it hit", and the landing reads as a PPT fly-in. Game juice (Vlambeer's screenshake theory) and anime impact frames give the same answer: for those few frames of the hit, time is bitten down, and only then does the impulse reach the viewer's hands. The two forms are an intensity ladder: B stacks damage numbers and combo counter pops on a local hit-stop, editing a feature list into a combo, with the strongest narrative feel; C is the heaviest punch: a hard stop flips to negative for 3 frames and bursts speed lines, the highest and most stylized emphasis level.

## Choosing between the two forms
| Form | Method | Use for |
|----|------|------|
| B hit-counter (combo count) | Three cards slam in one after another, and each hit = a 2f hit-stop + a damage number floating up + a "xN" counter pop escalating each time; the demo writes the "damage" as the production time vmotion saves with each feature, which floats away and lands in the card footer | Feature-point barrage sections: "there are many features" told as a combo; a strong game-like language |
| C anime-impact (impact frame) | On the 3f hard stop of crash-zoom, the whole picture inverts to negative + radial speed lines + red-cyan chromatic aberration, all retracted on the 4th frame | The one punch that is the single climax of the whole video; the emphasis ceiling |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| B rhythm | three cards 28f apart (animation time 30/58/86), slamming down with ease-in(quad) over 10f before the hit; each hit freezes everything globally for 2f (the background diagonal-stripe scroll freezes too) | Even spacing gives the "combo" beat feel |
| B damage numbers | land on the lower middle of the card face, scale 1.45 -> 1 + floating up 150px out past the card edge, fading over 12f after 4f; font size per hit 88/104/124px, yellow italic + hard drop shadow | A fade over 16f drags and hides the next hit; starting the pop from above the card top collides with the corner counter |
| B counter | pulse peaks 1.3/1.45/1.6, rotate −2/−4/−6 degrees, font size 140/166/196px, falling back with `exp(−t/2.4)`; a three-cell heat bar lights up cell by cell | Escalating each time is the lifeline: three equal sizes cannot read "hitting harder and harder" |
| C hard-stop fast push | first a 6f wind-up pull-back to 0.985, then crash-zoom 6f ease-in(cubic) pushing to 2.25x (card height 454x2.25 ≈ 95% of frame height, so the outline is not cut in half by the frame), the card center converging to the middle of the screen; flight frames use time-sampled motion blur + a sharp center copy | The fast-push parameters follow the crash-zoom-punch card |
| C impact frame | 3f from the hard stop: `invert(1) grayscale(1) contrast(1.45)` + 34 thick wedges + 22 fine needles of speed lines (shape changing every frame, inner ends eaten by a radial fade to leave a focal point) + red/cyan negative copies screen-blended with ±8px offsets; all retracted on the 4th frame, and the page outside the card darkens for a beat | 3f is the sweet spot: from 4f the viewer starts to "see clearly" the negative and the trick is exposed |
| C recovery shake | from the 4th frame a 6px exponential decay (tau≈2.2f), drying out in ~12f | The amplitude must clear the threshold of the eye (perceptibility precedent) |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- B's hit-stop **must be global**: the background scroll must freeze too, otherwise it does not read as "time bitten down" and merely looks like that card dropped frames. The lifeline is the demo driving every layer with one unified remapped frame df; only effects like the white flash that must "happen even during the freeze" are driven by the real frame f
- Frame remapping shares a technical root with speed-ramp-freeze, so do not stack the two cards in the same shot: the two remaps fight each other and the rhythm reads as a glitch
- C's negative frames steal a lot of attention in a film with a paper-and-ink aesthetic: limit to one climax, and it must land on the same frame as the impact sound effect (foley goes through sound-design); a silent negative frame reads as a flash gone wrong
- B has a strong game language (damage numbers / combos are an obvious game joke), so use it with care when the product tone is serious
- After multiple hit-stops in B the real frames exceed the animation time by the accumulated frozen frames, so when budgeting the shots convert with `real hit frame = animation hit frame + frozen frames so far` (demo HITS_REAL)

## Reference implementation
demos/effects/impact-feedback/
(AnimeImpact.tsx / HitCounter.tsx)
