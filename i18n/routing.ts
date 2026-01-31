import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'zh-CN'],
 
  // Used when no locale matches
  // TODO: Currently /es redirects to /en/es. Looks like a bug on the library/tutorial.
  defaultLocale: 'en'
});