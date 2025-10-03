import { KeyEmptyIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Flex, IconButton, Text } from '@roar/ui'

type EmptySlotProps = {
  isPending: boolean
  variant?: 'basic' | 'extended'
}

export const EmptySlotLocalPD = ({ isPending, variant = 'basic' }: EmptySlotProps) => {
  const { t } = useTranslation('keys')
  if (variant === 'extended') {
    return (
      <Flex gap={8} direction="row">
        <Flex py={4} px={2} minW="170px">
          <IconButton
            variant="plain"
            size="md"
            rounded="full"
            loading={isPending}
            mr={3}
            icon={<KeyEmptyIcon w={10} h={10} mt={1} />}
            aria-label={t('no_key')}
          />
          <Flex direction="column">
            <Text fontSize="sm" fontWeight="bold">
              {t('marking')}
            </Text>
            <Text fontSize="sm" data-testid="key-marking-no-key">
              {t('no_key')}
            </Text>
          </Flex>
        </Flex>
        <Flex direction="column" py={4} px={2}>
          <Text fontSize="sm" fontWeight="bold">
            {t('name')}
          </Text>
          <Text fontSize="sm" lineClamp={1} data-testid="key-name-no-key">
            {t('no_key')}
          </Text>
        </Flex>
      </Flex>
    )
  }

  // basic
  return (
    <>
      <IconButton
        variant="plain"
        size="md"
        rounded="full"
        loading={isPending}
        icon={<KeyEmptyIcon w={10} h={10} mt={2} />}
        aria-label={t('no_key')}
      />
      <Text fontSize="sm" fontWeight="semibold" ml={3} data-testid="key-marking-no-key">
        {!isPending && t('no_key')}
      </Text>
    </>
  )
}
