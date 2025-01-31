import { SettingsIcon, SystemManagementIcon, ThunderIcon } from '@roar/icons'

import { AppRoute } from '@/app/routes/app-route'

import { NavbarSchemaProps } from './navbar.enum'

export const navbarSchema: NavbarSchemaProps = [
  {
    name: 'work',
    id: crypto.randomUUID(),
    icon: ThunderIcon,
    paths: [
      { name: 'hand_out_key', path: '/hand_out', id: crypto.randomUUID() },
      { name: 'hand_in_key', path: '/hand_in', id: crypto.randomUUID() },
    ],
  },
  {
    name: 'system_management',
    id: crypto.randomUUID(),
    icon: SystemManagementIcon,
    paths: [
      {
        name: 'keys_and_persons',
        id: crypto.randomUUID(),
        subPaths: [{ name: 'keys', path: AppRoute.KEYS.KEY_LIST, id: crypto.randomUUID() }],
      },
      {
        name: 'accesses_and_devices',
        id: crypto.randomUUID(),
        subPaths: [
          { name: 'cylinders', path: AppRoute.CYLINDERS.CYLINDER_LIST, id: crypto.randomUUID() },
          { name: 'properties', path: AppRoute.PROPERTIES.PROPERTY_LIST, id: crypto.randomUUID() },
        ],
      },
    ],
  },
  {
    name: 'settings',
    id: crypto.randomUUID(),
    icon: SettingsIcon,
    paths: [{ name: 'system_settings', path: AppRoute.SYSTEM_SETTINGS, id: crypto.randomUUID() }],
  },
]
