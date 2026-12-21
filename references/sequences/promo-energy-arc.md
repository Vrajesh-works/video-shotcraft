---
name: promo-energy-arc
summary: The whole-film energy skeleton: low-key brand opening, then a single-protagonist biography, then a feature climb with breathing title cards between, then a launch-event peak to close
use_when: The default whole-film structure for a 30-60s multi-feature web product promo (fill the skeleton at the storyboard stage first, then pick cards)
segments: 4 slots + 2-4 breathing title cards
---

## Intent

It combines the rhythm rules scattered across R1-R3/Q5/Q8/P4 into one fill-in-the-blank whole-film curve. The finished template film (1085f) and two independent reproductions (900f each) all converged on the same skeleton across three tabulations. It is a default and not a rule: any project may deviate deliberately, and the deviation is written into the project spec.

## Slot table

| Slot | Share of runtime | Energy | Job | Candidate recipe cards |
|------|----------|------|------|------------|
| 1 Brand opening | 8-12% (30s film); opening + biography together can reach 20% (template film) | Low | Wordmark stamp + hold of at least 1s (R1), handing off to the product page | brand-ink-open |
| 2 Single-protagonist biography | 12-15% | Medium (highest texture, slowest pace) | One protagonist, one complete action arc of at least 3s (Q5/R3), establishing the product's atomic unit | spotlight-hero-card (+ the aesthetic-rules.md Q2 high-definition rasterize technique) |
| 3 Feature climb | 55-65% | Medium-high alternating with low | Each shot is bound to one distinct feature, and a technique is the protagonist only once (P4); insert breathing title cards between shots as needed | deck-deal-flyin / type-and-filter / list-stack-press / row-embed / document-typewriter-reveal |
| 4 Launch-event close | 13-16% | Peak (highest in the film) | Each feature already shown contributes a representative element to a group photo surrounding the wordmark (Q8), sign-off hold of at least 1s (R1) | outro-group-photo-launch |

Rules for breathing title cards (paper-title-card): insert one after every 1-2 feature shots, each 50-55f (about 1.8s), 2-4 in the whole film; before an important feature appears, use one as a lead-in card (C2). In the template film's 10 shots, title cards took 4 seats, and each of the two reproductions took 2; set the density by the number of feature shots.

## Fill-in process (replaces ad-hoc derivation)

1. List the product's features (P4) and count the number N of feature shots.
2. Allocate total frames by the slot table: first subtract the budgets for slots 1, 2, 4 and the title cards, and split the remainder evenly across slot 3. Within each shot's budget, **set aside the hold/rest frames first** (R1 settle of at least 30f, batch ending 15f, R3) and then lay out the motion, rather than laying out the motion and then looking for gaps.
3. Alternate energy in slot 3: interleave high-energy shots (deal / stack) with steady-rhythm shots (interaction / reading fields), and put the shot with the highest information density (document / report type) before the peak closing; the template film and both reproductions all placed the document / report shot 2nd-3rd from last.
4. Scan the shots/ front matter slot by slot to pick cards, and read the full text of the chosen cards.
5. Once the shots are fixed, pick a transition variant at each seam (the three-variant selection of the shot-transitions technique card) and write it into the "key motion" column of the storyboard table; the transition frames are taken from the budgets of the adjacent shots.

## Known pitfalls

- Applying the skeleton globally as a style rule: the slot shares are single-instance empirical evidence from the template film (labeled: single-instance precedent). A 15s short or a single-feature product should merge slots boldly, but the two ends, slot 1 hold and slot 4 peak, cannot be dropped.
- Piling only high-energy shots in slot 3: consecutive high energy reads as noisy, and alternation and title cards are the rhythm itself.
- Writing the breathing title card as a second tagline: if a title card repeats the outro copy, delete it (P4 precedent: outro tagline deduplication).

## Reference implementation

The template/src/aifl/Main.tsx AIFL_SHOTS slot table (sum=1085f).
