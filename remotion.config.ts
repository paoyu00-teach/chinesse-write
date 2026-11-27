import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setConcurrency(4);
// Uncomment if Remotion cannot download its own headless Chrome:
// Config.setBrowserExecutable('/path/to/chrome');
