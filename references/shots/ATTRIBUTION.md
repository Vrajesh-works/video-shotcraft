# Shot card sources and licensing notes (48 cards added in 2026-08, 38 remain after the 2026-10 trim)

The motion techniques in this batch of shot cards were studied from publicly released product promo films and open-source project homepages.
**Every implementation is re-implemented from scratch**: the repository contains no
original film clips, screenshots, art assets or brand elements; the copy, colors and UI content in the implementations are all
neutral placeholder templates. The original authors took no part in this project, and the sources noted on the cards are only a tribute and a research trail
("reference only, re-implemented").

## Legal boundary (important)

- Abstract motion **techniques** (timing structure, easing ideas, choreography logic) generally fall within the realm of
  methods and ideas; but **concrete expression** (the original film's imagery, art, copy, brand elements, and
  recognizable overall audiovisual presentation) is protected by copyright, trademark and other rights. This project studies only the former, and
  avoids copying the latter by rewriting everything, removing brands and using placeholders.
- A source work being "publicly released" **does not** grant permission to replicate or derive from it. This table records research
  provenance and is not a license; for sources without explicit permission, what we rely on is the practice of "technique reference +
  independent rewrite, no original material", and not any authorization from the rights holders.
- If any rights holder believes a card's implementation still copies their concrete expression, please open an issue,
  and we will promptly adjust or remove the corresponding content and attribution.

## Source list

Note: the table below records sources by **research batch** (one batch corresponds to one reference film or one reference site,
covering the several cards derived from that batch); the card files themselves carry no source attribution, and per-card attribution is in the
"Per-card source mapping" table at the end.

| Research batch | Source | Type | Status |
|---|---|---|---|
| anime.js | https://animejs.com/ official site demos (GitHub: juliangarnier/anime) | Open-source project homepage (MIT project; copyright of the site demos' artwork belongs to the author) | Technique reference, re-implemented; none of its code or art used |
| remotion-bits.dev | https://remotion-bits.dev/ | Open-source example collection | Technique reference, re-implemented; none of its code used |
| x.com/amirdzm | Two motion pieces publicly posted on X (about 13s "Storyboard → Result" and others) | Personal work (publicly posted, no permission to replicate) | Technique reference, re-implemented; no original material |
| x.com/1amanly | Motion work publicly posted on X | Same as above | Same as above |
| x.com/Jerrythe2d | Motion work publicly posted on X (about 84s) | Same as above | Same as above |
| x.com/bohdanmotion | Motion work publicly posted on X (about 26s) | Same as above | Same as above |
| x.com/thiswillblossom | SaaS concept ad publicly posted on X (about 2.1s four-panel grid) | Same as above | Same as above |
| x.com/tvnxty | Firecrawl brand / product promo film (about 66s, publicly released) | Commercial promo film (publicly released, no permission to replicate) | Technique reference, re-implemented; no original material |
| x.com/aizal_mp4 (individual cards) | Willow Voice product promo film (work by motion designer aizal, about 41s) | Commercial promo film (publicly released, no permission to replicate) | Technique reference, re-implemented; no original material |
| Douyin Guanjishe (dy09) | An edit of the Honor AI concept film posted by the Douyin account "Guanjishe" (about 22.6s) | Re-posted edit; the underlying material is brand-oriented concept content (involving Honor brand elements) | Technique reference, re-implemented; the brand wordmark was replaced with a neutral placeholder word |
| Douyin Jiang Jinglian (dy08, individual cards) | Work publicly posted by the Douyin account "Jiang Jinglian" (about 19.4s vertical) | Personal work (publicly posted, no permission to replicate) | Technique reference, re-implemented; no original material |
| reference/brand-scan | Customized from a reference image provided by the user | Internal requirement | Original implementation |

> Known precision limit: the X / Douyin sources were recorded per account homepage at the time, and
> the specific post URLs were not kept one by one (the original films were kept locally only during research and were not committed). The table adds the duration and content
> description of the recognizable works as far as possible; for item-by-item tracing, search the corresponding account on that basis.

## Per-card source mapping

The correspondence between the 38 existing cards and the research batches (from the original-film segment mapping records made during research):

| Source | Cards |
|---|---|
| anime.js official site demos | `radial-wave`, `value-stagger-gradient` |
| remotion-bits.dev | `basic-3d-scene`, `blur-slide`, `card-stack`, `carousel-3d`, `cursor-flyover`, `flying-words`, `fracture`, `glitch-cycle`, `gradient-transition`, `list-reveal`, `mosaic-reframe`, `terminal-3d` |
| x.com/1amanly | `avatar-bracket-carousel`, `countdown-arc-scatter`, `pill-chip-slot-cycle-handled`, `radial-ripple-phone-chips` |
| x.com/Jerrythe2d | `bezier-source-converge-merge`, `chip-grid-single-select-blackout`, `doc-park-left-pill-deal`, `picker-carousel-feature-cycle`, `scan-bracket-sweep`, `vertical-word-roll-blur-cycle` |
| x.com/aizal_mp4 (Willow Voice) | `aurora-bloom-bg-flip`, `glass-pill-dictation-typing` |
| x.com/amirdzm (work a) | `brace-expand`, `grain-dissolve` |
| x.com/bohdanmotion | `outline-word-fill`, `word-relay-geometry` |
| x.com/thiswillblossom | `quad-split-parallel-scenes` |
| x.com/tvnxty (Firecrawl promo film) | `product-card-progressive-assemble`, `research-card-stack-scroll` |
| Douyin Guanjishe | `logo-shrink-wordmark-lockup`, `white-flash-logo-simplify-cut` |
| Customized from user reference image (brand-scan) | `assemble-then-type-flyin`, `scanline-annotate-focus`, `scanline-assemble-flyin` |
