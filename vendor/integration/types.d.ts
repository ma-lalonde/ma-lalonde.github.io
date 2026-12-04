declare module 'astrowind:config' {
  // Inline `import()` types: a relative `import` statement is not allowed
  // inside an ambient module declaration.
  export const SITE: import('./utils/configBuilder').SiteConfig;
  export const METADATA: import('./utils/configBuilder').MetaDataConfig;
  export const UI: import('./utils/configBuilder').UIConfig;
  export const ANALYTICS: import('./utils/configBuilder').AnalyticsConfig;
}
