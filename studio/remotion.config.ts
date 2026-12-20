import {Config} from '@remotion/cli/config';

// Deterministic, CI-friendly defaults. The workflow also passes these as CLI
// flags so a local `npx remotion render` behaves the same as GitHub Actions.
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// SwiftShader through ANGLE: software WebGL that works on GPU-less runners.
Config.setChromiumOpenGlRenderer('swangle');
Config.setChromeMode('headless-shell');
Config.setConcurrency(1);
