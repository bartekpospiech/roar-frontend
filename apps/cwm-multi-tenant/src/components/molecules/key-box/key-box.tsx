import { KeyIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Flex, IconButton, Stack, Text } from '@roar/ui'

import { keys, Views } from './key-box.schema'

export const KeyBox = (): JSX.Element => {
  const { t } = useTranslation()
  return (
    <Flex gap={4} data-testid={Views.KEY_BOX}>
      {keys.map(key => (
        <Flex alignItems="center" key={key.id} pr={3}>
          <Stack spacing={0} pr={2}>
            <Text fontSize="sm" fontWeight="semibold" align="end">
              {key.marking}
            </Text>
            <Text fontSize="sm" align="end">
              {t(key.type)}
            </Text>
          </Stack>
          <IconButton
            variant="round"
            bg="brand.100"
            size="md"
            isRound
            icon={<KeyIcon color="brand.800" />}
            aria-label={t(key.type)}
          />
        </Flex>
      ))}
    </Flex>
  )
}
