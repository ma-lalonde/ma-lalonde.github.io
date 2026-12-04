import merge from 'lodash.merge';

export type Config = {
  site?: SiteConfig;
  metadata?: MetaDataConfig;
  ui?: unknown;
};

export interface SiteConfig {
  name: string;
  site?: string;
  base?: string;
}
export interface MetaDataConfig {
  title?: {
    default: string;
    template: string;
  };
}
export interface AnalyticsConfig {
  /** Self-hosted Umami; both values empty means no analytics. */
  umami: {
    src: string;
    websiteId: string;
  };
}

export interface UIConfig {
  theme: string;
}

const DEFAULT_SITE_NAME = 'Website';

const getSite = (config: Config) => {
  const _default = {
    name: DEFAULT_SITE_NAME,
    site: undefined,
    base: '/',
  };

  return merge({}, _default, config?.site ?? {}) as SiteConfig;
};

const getMetadata = (config: Config) => {
  const siteConfig = getSite(config);

  const _default = {
    title: {
      default: siteConfig?.name || DEFAULT_SITE_NAME,
      template: '%s',
    },
  };

  return merge({}, _default, config?.metadata ?? {}) as MetaDataConfig;
};

const getUI = (config: Config) => {
  const _default = {
    theme: 'system',
  };

  return merge({}, _default, config?.ui ?? {}) as UIConfig;
};

// Read from the build environment (the deploy workflow sets both), not from the config file.
const getAnalytics = (): AnalyticsConfig => ({
  umami: {
    src: process.env.UMAMI_SCRIPT_URL ?? '',
    websiteId: process.env.UMAMI_WEBSITE_ID ?? '',
  },
});

export default (config: Config) => ({
  SITE: getSite(config),
  METADATA: getMetadata(config),
  UI: getUI(config),
  ANALYTICS: getAnalytics(),
});
