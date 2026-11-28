// Compatibility exports; all editable content lives in the root configuration.
import config from '../retrofolio.config.js';
import {validateConfig,githubUsername} from './configSchema.js';
validateConfig(config);
export const {site,profile,home,footer,terminal,themes,pixelArt,lab,projects,articles}=config;
export const githubUser=githubUsername(profile.github);
export const activityEnabled=site.githubActivity&&Boolean(githubUser);
export const shellPrompt=terminal.username+'@'+terminal.hostname+':'+terminal.directory+'$';
export const creditUrl=footer.creditUrl||profile.github;
