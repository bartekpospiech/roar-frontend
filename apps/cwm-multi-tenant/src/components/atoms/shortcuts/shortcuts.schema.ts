import { KeyNormal, PropertyIcon, SettingsIcon } from '@roar/icons'
import { As } from '@roar/ui'

import { AppRoute } from '@/app/routes'

type ShortcutsProps = {
  icon: As
  link: string
  label: string
  id: number | string
}[]

export const shortcuts: ShortcutsProps = [
  { label: 'properties', link: AppRoute.PROPERTIES.PROPERTY_LIST, id: crypto.randomUUID(), icon: PropertyIcon },
  { label: 'keys', link: AppRoute.KEYS.KEY_LIST, id: crypto.randomUUID(), icon: KeyNormal },
]
