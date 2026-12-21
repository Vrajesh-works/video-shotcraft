#!/usr/bin/env python3
"""smoke-render-demos.py: demo render smoke test.

Closes the "compiles but does not run" gap: the existing CI only runs tsc compilation and does not check whether
a demo can actually render. This script scans every demo that has a duration export (`_DURATION` / `_DUR`),
generates a temporary Root that registers all of them, then renders the first frame of each one and asserts the output file is non-empty
and the render does not crash.

Usage (from the repository root):
    python3 assets/scripts/smoke-render-demos.py [--subset a,b,c] [--list]

Prerequisites:
    - template/ has had `npm install` run (remotion 4.0.484)
    - @remotion/motion-blur, used by demos/, is installed into template (installed temporarily in CI)
    - Demos that need textures: the files in demos/_textures/ are copied to
      template/public/textures/live/ (the script copies any missing ones automatically)
    - Demos that need a source mp4 (such as clipcard-looping): skipped and reported, not counted as failures

Exit code: 0 if everything passes; 1 if any demo fails to render (the failure list is printed).
"""

import argparse
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
TEMPLATE = ROOT / 'template'
TEMPLATE_SRC = TEMPLATE / 'src'
TEXTURES_SRC = ROOT / 'demos' / '_textures'
TEXTURES_DST = TEMPLATE / 'public' / 'textures' / 'live'
DUR_PAT = re.compile(r'export const (\w+_DURATION|\w+_DUR)\s*=')

# Demos that need a real mp4 source and cannot be generated automatically (skipped, the script only reports them)
MATERIAL_REQUIRED = {'ClipCardLooping'}


def find_demos():
    """Return [(path, duration export name, component name)], sorted by path."""
    out = []
    for f in sorted((ROOT / 'demos').rglob('*.tsx')):
        # Retired shots are kept only for old workbench projects and do not become sample shots of the current shot library again.
        if '_legacy' in f.relative_to(ROOT / 'demos').parts:
            continue
        src = f.read_text(encoding='utf-8')
        m = DUR_PAT.search(src)
        if not m:
            continue
        durname = m.group(1)
        stem = f.stem
        # The component export must really exist (`export const <stem>` and it must be a component, not a constant).
        # The regex matches precisely, to avoid false positives when the file name appears in a comment or string.
        if not re.search(rf'export const {re.escape(stem)}\s*:\s*React\.FC\s*=', src):
            continue
        out.append((f, durname, stem))
    return out


def write_smoke_root(demos):
    """Generate template/src/smoke-root.tsx, which registers all demos."""
    lines = ["import { Composition, registerRoot } from 'remotion';"]
    regs = []
    for f, durname, stem in demos:
        rel = os.path.relpath(f, TEMPLATE_SRC).replace('.tsx', '')
        lines.append(f"import {{ {stem}, {durname} }} from '{rel}';")
        regs.append(
            f'  <Composition id="{stem}" component={{{stem}}} '
            f'durationInFrames={{{durname}}} fps={{30}} width={{1920}} '
            f'height={{1080}} />'
        )
    lines.append('export const Root: React.FC = () => (<>')
    lines += regs
    lines.append('</>);')
    lines.append('registerRoot(Root);')
    (TEMPLATE_SRC / 'smoke-root.tsx').write_text('\n'.join(lines) + '\n', encoding='utf-8')


def ensure_textures():
    """Copy the image textures from demos/_textures to template/public/textures/live.
    Only images (.png/.jpg/.webp) are copied; data files such as layout.json are skipped,
    because they are imported into TS and are not runtime textures."""
    if not TEXTURES_SRC.exists():
        return 0
    os.makedirs(TEXTURES_DST, exist_ok=True)
    IMG_EXT = {'.png', '.jpg', '.jpeg', '.webp'}
    copied = 0
    for f in TEXTURES_SRC.iterdir():
        if f.is_file() and f.suffix.lower() in IMG_EXT and not (TEXTURES_DST / f.name).exists():
            shutil.copy2(f, TEXTURES_DST / f.name)
            copied += 1
    return copied


def render_one(stem, out_dir):
    """Render the first frame of one demo and return (ok, output path or error message)."""
    out = out_dir / f'{stem}.png'
    r = subprocess.run(
        ['npx', 'remotion', 'still', 'src/smoke-root.tsx', stem,
         '--frame=0', str(out), '--log=error'],
        cwd=TEMPLATE,
        capture_output=True,
        text=True,
    )
    if r.returncode != 0:
        return False, r.stderr[-400:]
    if not out.exists() or out.stat().st_size == 0:
        return False, 'rendered but empty output'
    return True, None


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--subset', help='comma-separated component names, render only these')
    ap.add_argument('--list', action='store_true', help='only list renderable demos')
    args = ap.parse_args()

    demos = find_demos()
    if args.list:
        for _, _, stem in demos:
            print(stem)
        return 0

    if args.subset:
        wanted = set(args.subset.split(','))
        available = {s for _, _, s in demos}
        unknown = wanted - available
        if unknown:
            print(f'error: subset contains demos that were not found: {sorted(unknown)}')
            return 1
        demos = [(f, d, s) for f, d, s in demos if s in wanted]

    # Filter out demos that need source material
    skip = [(f, d, s) for f, d, s in demos if s in MATERIAL_REQUIRED]
    run = [(f, d, s) for f, d, s in demos if s not in MATERIAL_REQUIRED]

    print(f'Scanned {len(demos)} demos with a duration export; '
          f'skipped (need source material) {len(skip)}; will render {len(run)}')
    if skip:
        print(f'  skipped: {", ".join(s for _, _, s in skip)}')

    write_smoke_root(run)
    ensure_textures()

    with tempfile.TemporaryDirectory() as tmp:
        out_dir = Path(tmp)
        failed = []
        for f, durname, stem in run:
            ok, err = render_one(stem, out_dir)
            if ok:
                print(f'  ✓ {stem}')
            else:
                print(f'  ✗ {stem}: {err}')
                failed.append(stem)

    # Clean up the generated smoke-root
    (TEMPLATE_SRC / 'smoke-root.tsx').unlink(missing_ok=True)

    if failed:
        print(f'\nFailed {len(failed)}: {failed}')
        return 1
    print(f'\nAll {len(run)} demos rendered their first frame successfully ✓')
    return 0


if __name__ == '__main__':
    sys.exit(main())
