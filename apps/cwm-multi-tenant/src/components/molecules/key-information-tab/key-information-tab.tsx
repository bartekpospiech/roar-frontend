import { EditIcon, KeyDynamic, KeyNormal } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Divider, Flex, Heading, Stack, Text } from '@roar/ui'
import { Tag } from '@roar/ui-v2'

type KeyInformationTabProps = {
  data: {
    name: string
    id: string
    type: string
    status: string
    secondMarking: string
    firmwareVersion: string
    assignedTo: {
      displayName: string
    }
    marking: string
    currentLoalSize: number
  }
}

export const KeyInformationTab = ({ data }: KeyInformationTabProps): JSX.Element => {
  const { t } = useTranslation()
  const valueStatus = data.status

  const variantMap: Record<string, 'subtle' | 'gray' | 'warning' | 'danger'> = {
    LOST: 'warning',
    BROKEN: 'danger',
    HANDED_OUT: 'subtle',
    IN_STOCK: 'gray',
  }

  const variant = variantMap[valueStatus] || 'gray'

  const formatLabel = (label: string) => {
    const lowerCasedLabel = label.toLowerCase()
    const words = lowerCasedLabel.split('_')
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1)
    return words.join(' ')
  }

  return (
    <Stack direction="row" spacing={6} w="full" my={6} alignItems="stretch">
      <Flex direction="column" justifyContent="flex-start" alignItems="center">
        <Flex direction="initial" justifyContent="center" alignItems="center" p={4} mt="0px" zIndex={2}>
          {data.type === 'DYNAMIC' ? <KeyDynamic {...iconStyle} /> : <KeyNormal {...iconStyle} />}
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
            {data.name}
          </Heading>
          <Text fontSize="lg" mb={4}>
            {data.marking}
          </Text>
          <Tag mb={6} variant={variant} width="auto" alignSelf="center">
            {formatLabel(valueStatus)}
          </Tag>
          {valueStatus === 'HANDED_OUT' && (
            <Button size="md" mb={4}>
              {t('hand_in_key')}
            </Button>
          )}
          <Button size="md" mb={4} variant="outline">
            Report lost key
          </Button>
        </Flex>
      </Flex>
      <Box bgColor="white" py={9} px={7} w="full" borderRadius="lg" height="auto" flex={1}>
        <Flex justifyContent="space-between" alignItems="center" mb={6}>
          <Heading color="brand.600" fontSize="sm">
            {t('information')}
          </Heading>
          <Button variant="outline" size="sm" px={5}>
            <EditIcon mr={3} color="transparent" /> {t('edit')}
          </Button>
        </Flex>
        <Divider orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
        <Stack direction="row" gap={6}>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2} fontWeight="bold">
              Second marking
            </Heading>
            <Text fontSize="sm" mb={4}>
              {data.secondMarking || 'No second marking'}
            </Text>
            <Heading fontSize="sm" mb={2}>
              Type
            </Heading>
            <Text fontSize="sm" mb={4}>
              {data.type}
            </Text>
            <Heading fontSize="sm" mb={2}>
              Firmware
            </Heading>
            <Text fontSize="sm" mb={4}>
              {data.firmwareVersion}
            </Text>
          </Flex>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2}>
              Assinged to
            </Heading>
            <Text fontSize="sm" mb={4}>
              {data.assignedTo ? data.assignedTo.displayName : ''}
            </Text>
            <Heading fontSize="sm" mb={2}>
              Access list size
            </Heading>
            <Text fontSize="sm" mb={4}>
              {data.currentLoalSize?.toLocaleString() || 'No access list'}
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
