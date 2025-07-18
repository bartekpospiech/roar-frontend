import { FastIcon, KeyIcon, PackageIcon } from '@roar/icons'
import { Text } from '@roar/ui'

export const notificationsMock = [
  {
    id: crypto.randomUUID(),
    unread: true,
    icon: <FastIcon w={6} h={6} />,
    title: 'Upcoming maintenance',
    date: '2024-05-29 08:57',
    children: (
      <Text>
        Maintenance for your system is planned Friday May 31st 02:00-03:00. CLIQ Web Manager will be unavailable during
        this time.
      </Text>
    ),
  },
  {
    id: crypto.randomUUID(),
    icon: <PackageIcon w={5} h={5} />,
    title: 'System extension available',
    date: '2024-05-20 14:39',
    children: (
      <Text>There are elements available for activation in your system. Go to Extensions upload to take action.</Text>
    ),
  },
  {
    id: crypto.randomUUID(),
    icon: <KeyIcon w={5} h={5} strokeWidth="unset" />,
    title: 'C-key certificate about to expire',
    date: '2024-05-20 14:39',
    children: <Text>There are C-key certificates about to expire. Renew the certificates as soon as possible.</Text>,
  },
]
