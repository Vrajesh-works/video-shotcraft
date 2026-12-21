# BGM licensing records

`assets/audio/` keeps only the BGM candidates. SFX are downloaded from Freesound per project,
and their sources and licenses are written to that project's
`public/audio/sfx/audio-manifest.json` and `FREESOUND-CREDITS.md`.
The workflow is in [sfx-sourcing.md](../../references/sfx-sourcing.md).
The original records for the template's legacy SFX are in [template audio sources](../../template/public/audio/ATTRIBUTION.md).

## bgm/ (BGM candidates, Mixkit Stock Music Free License, no attribution required, commercial use allowed)

| File name | Track title | Artist | Genre | BPM | URL |
|---|---|---|---|---|---|
| `bgm-tech-house.mp3` | (carried over from the first batch, individual tracks cannot be traced) | n/a | Tech House | ~124 | Mixkit, re-check before commercial use |
| `cat-walk.mp3` | Cat Walk | Arulo | House | ~129 | https://assets.mixkit.co/music/371/371.mp3 |
| `g-eazy-nba-type.mp3` | G Eazy NBA type | Arulo | Hip Hop | ~86 | https://assets.mixkit.co/music/403/403.mp3 |
| `house-vibez.mp3` | House Vibez | Lily J | House | ~123 | https://assets.mixkit.co/music/745/745.mp3 |
| `tonight-hiphop.mp3` | Tonight | Michael Ramir C. | Hip Hop | ~103 | https://assets.mixkit.co/music/841/841.mp3 |

BPM values were measured with librosa (least-squares beat grid fit, see references/music-beat-sync.md).
