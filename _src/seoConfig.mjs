export const config = {
  ga4: 'PASTE_PROJECTS_GA4_ID_HERE', clarity: 'PASTE_PROJECTS_CLARITY_ID_HERE',
  bing: 'PASTE_PROJECTS_BING_VERIFICATION_CODE_HERE',
  linkedin: 'PASTE_PROJECTS_LINKEDIN_COMPANY_URL_HERE',
  crunchbase: 'PASTE_PROJECTS_CRUNCHBASE_URL_HERE', instagram: 'PASTE_PROJECTS_INSTAGRAM_URL_HERE',
};
export const isSet = v => Boolean(v && !v.startsWith('PASTE_') && !['SKIP','NONE','NOT_LIVE_YET'].includes(v));
export const analyticsEnabled = isSet(config.ga4) || isSet(config.clarity);
