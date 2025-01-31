import { CogWheelMenuIcon, CylinderWhiteIcon, KeyIcon, PropertyIcon } from '@roar/icons'
import { As } from '@roar/ui'

import { AppRoute } from '@/app/routes'

type ShortcutsProps = {
  icon: As
  link: string
  label: string
  id: number | string
}[]

export const shortcuts: ShortcutsProps = [
  { label: 'keys', link: AppRoute.KEYS.KEY_LIST, id: crypto.randomUUID(), icon: KeyIcon },
  { label: 'cylinders', link: AppRoute.CYLINDERS.CYLINDER_LIST, id: crypto.randomUUID(), icon: CylinderWhiteIcon },
  { label: 'properties', link: AppRoute.PROPERTIES.PROPERTY_LIST, id: crypto.randomUUID(), icon: PropertyIcon },
  { label: 'system_settings', link: AppRoute.SYSTEM_SETTINGS, id: crypto.randomUUID(), icon: CogWheelMenuIcon },
]
