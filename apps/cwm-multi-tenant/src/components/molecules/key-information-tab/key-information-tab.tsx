import { EditIcon, KeyDynamic, KeyNormal } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Divider, Flex, Heading, Spinner, Stack, Text } from '@roar/ui'
import { Button, Tag } from '@roar/ui-v2'
import { useParams } from 'react-router-dom'

import { useSingleKey } from '@/hooks'

export const KeyInformationTab = (): JSX.Element => {
  const { uuid = '' } = useParams<{ uuid: string }>()
  const { data, isPending } = useSingleKey({ uuid })
  const { t } = useTranslation('keys')

  const variantMap: Record<string, 'subtle' | 'gray' | 'warning' | 'danger'> = {
    LOST: 'warning',
    BROKEN: 'danger',
    HANDED_OUT: 'subtle',
    IN_STOCK: 'gray',
  }

  const variant = variantMap[data?.status || 'IN_STOCK']

  const formatLabel = (label: string) => {
    const lowerCasedLabel = label.toLowerCase()
    const words = lowerCasedLabel.split('_')
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1)
    return words.join(' ')
  }

  if (isPending) {
    return (
      <Box mt={10} ml={10}>
        <Spinner size="xs" />
      </Box>
    )
  }

  return (
    <Stack direction="row" spacing={6} w="full" my={6} alignItems="stretch">
      <Flex direction="column" justifyContent="flex-start" alignItems="center">
        <Flex direction="initial" justifyContent="center" alignItems="center" p={4} mt="0px" zIndex={2}>
          {data?.type === 'DYNAMIC' ? <KeyDynamic {...iconStyle} /> : <KeyNormal {...iconStyle} />}
        </Flex>
        <Flex
          direction="column"
          textAlign="center"
          bgColor="white"
          p={8}
          pt={20}
          w="274px"
          h="full"
          borderRadius="lg"
          mt="-2.5rem"
          zIndex={1}
        >
          <Heading fontSize="lg" mb={2}>
            {data?.name}
          </Heading>
          <Text fontSize="lg" mb={4}>
            {data?.marking}
          </Text>
          <Tag mb={6} variant={variant} width="auto" alignSelf="center">
            {formatLabel(data?.status ?? '')}
          </Tag>
          {data?.status === 'HANDED_OUT' && (
            <Button size="md" mb={4}>
              {t('hand_in_key_title')}
            </Button>
          )}
          <Button size="md" mb={4} variant="outline">
            {t('report_key_lost')}
          </Button>
        </Flex>
      </Flex>
      <Box bgColor="white" py={9} px={7} w="full" borderRadius="lg" height="auto" flex={1}>
        <Flex justifyContent="space-between" alignItems="center" mb={6}>
          <Heading color="brand.600" fontSize="sm">
            {t('information')}
          </Heading>
          <Button variant="outline" size="sm" px={5}>
            <EditIcon color="transparent" /> {t('edit')}
          </Button>
        </Flex>
        <Divider orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
        <Stack direction="row" gap={6}>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2} fontWeight="bold">
              {t('second_marking')}
            </Heading>
            <Text fontSize="sm" mb={4}>
              {data?.secondMarking || t('no_second_marking')}
            </Text>
            <Heading fontSize="sm" mb={2}>
              Type
            </Heading>
            <Text fontSize="sm" mb={4}>
              {data?.type}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('firmware')}
            </Heading>
            <Text fontSize="sm" mb={4}>
              {data?.firmwareVersion}
            </Text>
          </Flex>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2}>
              {t('assigned_to')}
            </Heading>
            <Text fontSize="sm" mb={4}>
              {data?.assignedTo ? data.assignedTo.displayName : t('unassigned')}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('current_local_size')}
            </Heading>
            <Text fontSize="sm" mb={4}>
              {`${data?.currentLoalSize} / ${data?.maxLoalSize}`}
            </Text>
          </Flex>
        </Stack>
      </Box>
    </Stack>
  )
}

const iconStyle = {
  color: 'primary.light',
  borderRadius: 'full',
  w: '14',
  h: '14',
  fill: 'primary.light',
}
