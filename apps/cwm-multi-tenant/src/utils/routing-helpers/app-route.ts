export const AppRoute = {
  AUTH: {
    LOGIN: '/',
    LOGOUT: '/logout',
  },
  CYLINDERS: {
    CYLINDER_LIST: '/cylinders',
    CYLINDER: '/cylinder/$uuid',
  },
  DASHBOARD: '/dashboard',
  HAND_OUT_KEY: '/hand-out-key',
  HAND_IN_KEY: '/hand-in-key',
  KEYS: {
    KEY_LIST: '/keys',
    KEY: '/key/$uuid',
  },
  PRIVACY_STATEMENT: '/privacy-statement',
  PROPERTIES: {
    PROPERTY_LIST: '/properties',
    PROPERTY: '/propertie/$uuid',
  },
  SYSTEM_SETTINGS: '/system-settings',
  USER: {
    PROFILE: '/user/profile',
    SETTINGS: '/user/settings',
  },
  KEYHOLDER_DETAILS: '/keyholders/:uuid',
  KEYHOLDER_LIST: '/keyholders',
}
