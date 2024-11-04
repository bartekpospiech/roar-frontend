import { KeyIcon, PropertyIcon, SettingsIcon, SquarePlusIcon } from '@roar/icons'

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
    name: 'dashboard',
    id: crypto.randomUUID(),
    icon: SquarePlusIcon,
    paths: [{ name: 'home', path: AppRoute.DASHBOARD, id: crypto.randomUUID(), icon: SquarePlusIcon }],
  },
  {
    name: 'cylinders',
    id: crypto.randomUUID(),
    icon: KeyIcon,
    paths: [{ name: 'cylinders', path: AppRoute.CYLINDERS.CYLINDER_LIST, id: crypto.randomUUID(), icon: KeyIcon }],
  },
  {
    name: 'keys',
    id: crypto.randomUUID(),
    icon: KeyIcon,
    paths: [{ name: 'keys', path: AppRoute.KEYS.KEY_LIST, id: crypto.randomUUID(), icon: KeyIcon }],
  },
  {
    name: 'properties',
    id: crypto.randomUUID(),
    icon: PropertyIcon,
    paths: [
      { name: 'properties', path: AppRoute.PROPERTIES.PROPERTY_LIST, id: crypto.randomUUID(), icon: PropertyIcon },
    ],
  },
  {
    name: 'system_settings.system',
    id: crypto.randomUUID(),
    icon: SettingsIcon,
    paths: [
      { name: 'system_settings.title', path: AppRoute.SYSTEM_SETTINGS, id: crypto.randomUUID(), icon: SettingsIcon },
    ],
  },
]
