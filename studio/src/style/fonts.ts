// One family for the whole film (STYLE.md section 4) plus a mono for notes.
// @remotion/google-fonts blocks rendering until the files are loaded, so the
// first frame is never drawn with a fallback face.
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadTight} from '@remotion/google-fonts/InterTight';

const inter = loadInter('normal', {weights: ['400', '500', '700', '800'], subsets: ['latin']});
const mono = loadMono('normal', {weights: ['400', '500'], subsets: ['latin']});
const tight = loadTight('normal', {weights: ['600'], subsets: ['latin']});

export const FONT = inter.fontFamily;
export const MONO = mono.fontFamily;
export const FONT_TIGHT = tight.fontFamily; // giant numerals
