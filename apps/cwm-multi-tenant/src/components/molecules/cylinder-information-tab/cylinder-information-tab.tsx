import { CylinderDetails } from '@roar/api'
import {
  CylinderDoubleABIcon,
  CylinderDoubleAIcon,
  CylinderDoubleBIcon,
  CylinderDoubleEMIcon,
  CylinderDoubleMEIcon,
  CylinderEIcon,
  CylinderMIcon,
  EditIcon,
} from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Divider, Flex, Heading, Stack, Text } from '@roar/ui'
import { Button, Tag } from '@roar/ui-v2'

type CylinderInformationTabProps = {
  data: CylinderDetails
}

export const CylinderInformationTab = ({ data }: CylinderInformationTabProps): JSX.Element => {
  const { t } = useTranslation(['cylinders', 'translation'])
  let icon
  if (data?.plugB) {
    if (data.plugA.type === 'ELECTRONIC' && data.plugB.type === 'ELECTRONIC') {
      icon = <CylinderDoubleABIcon color="transparent" w={16} h={16} />
    } else if (data.plugA.type === 'ELECTRONIC' && data.plugB.type === 'MECHANICAL') {
      icon = <CylinderDoubleEMIcon color="transparent" w={16} h={16} />
    } else {
      icon = <CylinderDoubleMEIcon color="transparent" w={16} h={16} />
    }
  } else if (data.plugA.type === 'ELECTRONIC') {
    icon = <CylinderEIcon color="transparent" w={16} h={16} />
  } else {
    icon = <CylinderMIcon color="transparent" w={16} h={16} />
  }
  const valueStatus = data.status
  const variantMap: Record<string, 'subtle' | 'gray' | 'danger'> = {
    BROKEN: 'danger',
    INSTALLED: 'subtle',
    IN_STOCK: 'gray',
  }

  const variant = variantMap[valueStatus]

  const formatLabel = (label: string) => {
    const lowerCasedLabel = label.toLowerCase()
    const words = lowerCasedLabel.split('_')
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1)
    return words.join(' ')
  }
  return (
    <Stack direction="row" spacing={6} w="full" my={6} alignItems="stretch">
      <Flex direction="column" justifyContent="flex-start" alignItems="center">
        <Flex direction="initial" justifyContent="center" alignItems="center" mt="0px" zIndex={2}>
          {icon}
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
        </Flex>
      </Flex>
      <Box bgColor="white" py={9} px={7} w="full" borderRadius="lg" height="auto" flex={1}>
        <Flex justifyContent="space-between" alignItems="center" mb={6}>
          <Heading color="brand.600" fontSize="md">
            {t('information')}
          </Heading>
          <Button variant="outline" size="sm" px={5}>
            <EditIcon color="transparent" /> {t('edit', { ns: 'translation' })}
          </Button>
        </Flex>
        <Divider orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
        {data?.plugB ? (
          <Stack direction="row" gap={6}>
            <Flex direction="column" flex="1">
              <Heading fontSize="sm" mb={2}>
                {t('location')}
              </Heading>
              <Text fontSize="sm" mb={4}>
                {data.location}
              </Text>
              {data.plugA && 'group' in data.plugA && data.plugA.group?.name && (
                <>
                  <Heading fontSize="sm" mb={2}>
                    {t('group')}
                  </Heading>
                  <Text fontSize="sm" mb={4}>
                    {data.plugA.group.name}
                  </Text>
                </>
              )}
              <Heading fontSize="sm" mb={2}>
                {t('cylinder_model')}
              </Heading>
              <Text fontSize="sm" mb={4}>
                {data.cylinderModel}
              </Text>
              <Heading fontSize="sm" mb={2}>
                {t('length')}
              </Heading>
              <Text fontSize="sm" mb={4}>
                {(data.lengthSideA ?? 0) + (data.lengthSideB ?? 0)}
              </Text>
              <Heading fontSize="sm" mb={2}>
                {t('base_time_zone')}
              </Heading>
              <Text fontSize="sm" mb={4}>
                Europe/Warsaw
              </Text>
            </Flex>
            <Flex direction="column" flex="1">
              <Heading fontSize="md" mb={2} p={3} bg="blackAlpha.200">
                {t('cylinder_side_a')}
              </Heading>
              <Box p={3}>
                <Heading fontSize="sm" mb={2}>
                  {t('type')}
                </Heading>
                <Flex alignItems="center" mb={4}>
                  <CylinderDoubleAIcon color="transparent" />
                  <Text fontSize="sm" ml={2}>
                    {t(data.plugA.type)}
                  </Text>
                </Flex>
                <Heading fontSize="sm" mb={2}>
                  {t('firmware')}
                </Heading>
                <Text fontSize="sm" mb={4}>
                  {'firmware' in data.plugA && data.plugA.firmware !== null
                    ? data.plugA.firmware
                    : t('uknown', { ns: 'translation' })}
                </Text>
              </Box>
              <Heading fontSize="md" mb={2} p={3} bg="blackAlpha.200">
                {t('cylinder_side_b')}
              </Heading>
              <Box p={3}>
                <Heading fontSize="sm" mb={2}>
                  {t('type')}
                </Heading>
                <Flex alignItems="center" mb={4}>
                  <CylinderDoubleBIcon color="transparent" />
                  <Text fontSize="sm" ml={2}>
                    {t(data.plugB?.type)}
                  </Text>
                </Flex>
                <Heading fontSize="sm" mb={2}>
                  {t('firmware')}
                </Heading>
                <Text fontSize="sm" mb={4}>
                  {'firmware' in data.plugB && data.plugB.firmware !== null ? data.plugB.firmware : t('uknown')}
                </Text>
              </Box>
            </Flex>
          </Stack>
        ) : (
          <Stack direction="row" gap={6}>
            <Flex direction="column" flex="1">
              <Heading fontSize="sm" mb={2}>
                {t('location')}
              </Heading>
              <Text fontSize="sm" mb={4}>
                {data.location}
              </Text>
              {'group' in data.plugA && data.plugA.group?.name && (
                <>
                  <Heading fontSize="sm" mb={2}>
                    {t('group')}
                  </Heading>
                  <Text fontSize="sm" mb={4}>
                    {data.plugA.group.name}
                  </Text>
                </>
              )}
              <Heading fontSize="sm" mb={2}>
                {t('firmware')}
              </Heading>
              <Text fontSize="sm" mb={4}>
                {'firmware' in data.plugA && data.plugA.firmware !== null
                  ? data.plugA.firmware
                  : t('uknown', { ns: 'translation' })}
              </Text>
              <Heading fontSize="sm" mb={2}>
                {t('type')}
              </Heading>
              <Text fontSize="sm" mb={4}>
                {t(data.plugA.type)}
              </Text>
            </Flex>
            <Flex direction="column" flex="1">
              <Heading fontSize="sm" mb={2}>
                {t('cylinder_model')}
              </Heading>
              <Text fontSize="sm" mb={4}>
                {data.cylinderModel}
              </Text>
              <Heading fontSize="sm" mb={2}>
                {t('length')}
              </Heading>
              <Text fontSize="sm" mb={4}>
                {data.lengthSideA}
              </Text>
              <Heading fontSize="sm" mb={2}>
                {t('base_time_zone')}
              </Heading>
              <Text fontSize="sm" mb={4}>
                Europe/Warsaw
              </Text>
            </Flex>
          </Stack>
        )}
      </Box>
    </Stack>
  )
}
