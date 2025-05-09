import { SettingsIcon, SystemManagementIcon, ThunderIcon } from '@roar/icons'

import { AppRoute, requiredPermissions } from '@/app/routes'

import { NavbarSchemaProps } from './navbar.enum'

export const navbarSchema: NavbarSchemaProps = [
  // {
  //   name: 'work',
  //   id: crypto.randomUUID(),
  //   icon: ThunderIcon,
  //   paths: [
  //     {
  //       name: 'hand_out_key',
  //       path: '/hand_out',
  //       id: crypto.randomUUID(),
  //       requiredPermissions: requiredPermissions.HAND_OUT,
  //     },
  //     {
  //       name: 'hand_in_key',
  //       path: '/hand_in',
  //       id: crypto.randomUUID(),
  //       requiredPermissions: requiredPermissions.HAND_IN,
  //     },
  //   ],
  // },
  {
    name: 'system_management',
    id: crypto.randomUUID(),
    icon: SystemManagementIcon,
    paths: [
      {
        name: 'keys_and_persons',
        id: crypto.randomUUID(),
        requiredPermissions: requiredPermissions.KEY,
        subPaths: [
          {
            name: 'keys',
            path: AppRoute.KEYS.KEY_LIST,
            id: crypto.randomUUID(),
            requiredPermissions: requiredPermissions.KEY_LIST,
          },
        ],
      },
      {
        name: 'accesses_and_devices',
        id: crypto.randomUUID(),
        requiredPermissions: requiredPermissions.CYLINDER,
        subPaths: [
          {
            name: 'cylinders',
            path: AppRoute.CYLINDERS.CYLINDER_LIST,
            id: crypto.randomUUID(),
            requiredPermissions: requiredPermissions.CYLINDER_LIST,
          },
          {
            name: 'properties',
            path: AppRoute.PROPERTIES.PROPERTY_LIST,
            id: crypto.randomUUID(),
            requiredPermissions: requiredPermissions.PROPERTY_LIST,
          },
        ],
      },
    ],
  },
  // {
  //   name: 'settings',
  //   id: crypto.randomUUID(),
  //   icon: SettingsIcon,
  //   paths: [
  //     {
  //       name: 'system_settings',
  //       path: AppRoute.SYSTEM_SETTINGS,
  //       id: crypto.randomUUID(),
  //       requiredPermissions: requiredPermissions.SYSTEM_SETTING,
  //     },
  //   ],
  // },
]
