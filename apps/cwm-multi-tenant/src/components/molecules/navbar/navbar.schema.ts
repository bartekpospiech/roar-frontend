import { KeyIcon, PropertyIcon, SettingsIcon, ThunderIcon } from '@roar/icons'

import type { As } from '@roar/ui'

import { AppRoute } from '@/app/routes/app-route'

type NavbarSchemaProps = {
  name: string
  id: string
  icon: As
  paths: { name: string; path: string; id: string; icon: As }[]
}[]

export const navbarSchema: NavbarSchemaProps = [
  {
    name: 'Work',
    id: crypto.randomUUID(),
    icon: ThunderIcon,
    paths: [
      { name: 'cylinders', path: AppRoute.CYLINDERS.CYLINDER_LIST, id: crypto.randomUUID(), icon: KeyIcon },
      { name: 'keys', path: AppRoute.KEYS.KEY_LIST, id: crypto.randomUUID(), icon: KeyIcon },
      { name: 'properties', path: AppRoute.PROPERTIES.PROPERTY_LIST, id: crypto.randomUUID(), icon: PropertyIcon },
    ],
  },

  {
    name: 'Settings',
    id: crypto.randomUUID(),
    icon: SettingsIcon,
    paths: [{ name: 'system_settings', path: AppRoute.SYSTEM_SETTINGS, id: crypto.randomUUID(), icon: SettingsIcon }],
  },
]
