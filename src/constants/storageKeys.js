/**
 * Centralized AsyncStorage keys
 * Use these constants instead of hardcoded strings to avoid typos and ensure consistency
 */

export const STORAGE_KEYS = {
  // Authentication
  AUTH_TOKEN: 'authToken',
  USER_NAME: 'userName',
  IS_PAIRED: 'isPaired',
  ONBOARDING_DONE: 'onboardingDone',
  LOGGED_OUT: 'loggedOut',
  SESSION_EXPIRED_ALERT_SHOWN: 'sessionExpiredAlertShown',

  // Company & Selection
  SELECTED_GUID: 'SELECTED_GUID',
  SELECTED_COMPANY: 'selectedCompany',
  SELECTED_FY: 'selectedFY',

  // Device & Pairing
  PAIRED_DEVICE: 'pairedDevice',
  DEVICE_INFO: 'deviceInfo',

  // Cache
  CACHED_COMPANIES: 'cachedCompanies',
  HAS_FETCHED_COMPANIES: 'hasFetchedCompanies',
};

