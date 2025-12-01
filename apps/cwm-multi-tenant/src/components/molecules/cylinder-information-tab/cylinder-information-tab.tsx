import { PermissionLevel, singleCylinderQuery } from '@roar/api'
import { EditIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, CylinderIcon, CylinderSideIcon, Flex, Heading, Separator, Stack, Tag, Text } from '@roar/ui'
import { noPropertyTextStyle, variantMap } from '@roar/utils'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useParams } from '@tanstack/react-router'

import { ProtectedComponent } from '@/utils'

type CylinderInformationTabProps = {
  onEnterClick: () => void
}

export const CylinderInformationTab = ({ onEnterClick: onEditClick }: CylinderInformationTabProps) => {
  const { uuid } = useParams({
    from: '/_app/cylinders/$uuid',
  })
  const { data } = useSuspenseQuery(singleCylinderQuery(uuid))
  const { t } = useTranslation()

  const valueStatus = data.status
  const variant = variantMap[valueStatus]

  return (
    <Stack direction="row" gap={6} w="full" my={6} alignItems="stretch">
      <Flex direction="column" justifyContent="flex-start" alignItems="center">
        <Flex direction="initial" justifyContent="center" alignItems="center" mt="0px" zIndex={2}>
          <CylinderIcon
            doubleCylinder={!!data?.plugB}
            sideA={data?.plugA.type}
            sideB={data?.plugB?.type}
            w={16}
            h={16}
          />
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
          <Heading fontSize="lg" mb={2} wordBreak="break-all" overflowWrap="break-word" data-testid="cylinder-name">
            {data.name}
          </Heading>
          <Text fontSize="lg" mb={4} data-testid="cylinder-marking">
            {data.marking}
          </Text>
          <Tag mb={6} variant={variant} width="auto" alignSelf="center" data-testid="cylinder-status">
            {t(valueStatus)}
          </Tag>
        </Flex>
      </Flex>
      <Box bgColor="white" py={9} px={7} w="full" borderRadius="lg" height="auto" flex={1}>
        <Flex justifyContent="space-between" alignItems="center" mb={6}>
          <Heading color="brand.600" fontSize="md" data-testid="cylinder-information-header">
            {t('information')}
          </Heading>
          <ProtectedComponent requiredPermissions={['CYLINDER', PermissionLevel.FULL]}>
            <Button variant="outline" size="sm" px={5} onClick={onEditClick} data-testid="edit-cylinder-button">
              <EditIcon color="transparent" /> {t('edit')}
            </Button>
          </ProtectedComponent>
        </Flex>
        <Separator orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
        {data?.plugB ? (
          <Stack direction="row" gap={6}>
            <Flex direction="column" flex="1">
              <Heading fontSize="sm" mb={2} data-testid="cylinder-location-header">
                {t('location')}
              </Heading>
              <Text
                fontSize="sm"
                mb={4}
                wordBreak="break-all"
                overflowWrap="break-word"
                data-testid="cylinder-location-text"
              >
                {data?.location !== '' ? data.location : ''}
              </Text>
              {data.plugA && 'group' in data.plugA && data.plugA.group?.name && (
                <>
                  <Heading fontSize="sm" mb={2}>
                    {t('group')}
                  </Heading>
                  <Text fontSize="sm" mb={4} data-testid="cylinder-group-text">
                    {data.plugA.group.name}
                  </Text>
                </>
              )}
              <Heading fontSize="sm" mb={2} fontWeight="800">
                {t('cylinder_model')}
              </Heading>
              <Text
                fontSize="sm"
                mb={4}
                {...noPropertyTextStyle(data.lengthSideB)}
                data-testid="double-cylinder-model-text"
              >
                {data.cylinderModel || t('not_specified')}
              </Text>
            </Flex>
            <Flex direction="column" flex="1">
              <Heading fontSize="md" mb={2} p={3} bg="blackAlpha.200" data-testid="cylinder-sideA-header">
                {t('cylinder_side_a')}
              </Heading>
              <Box p={3}>
                <Heading fontSize="sm" mb={2} data-testid="cylinder-sideA-type-header">
                  {t('type')}
                </Heading>
                <Flex alignItems="center" mb={4}>
                  <CylinderSideIcon side="LEFT" sideA={data.plugA.type} sideB={data.plugB?.type} />
                  <Text fontSize="sm" ml={2} data-testid="cylinder-sideA-type-text">
                    {t(data.plugA.type.toLowerCase())}
                  </Text>
                </Flex>
                {data.plugA.type !== 'MECHANICAL' && (
                  <>
                    <Heading fontSize="sm" mb={2} data-testid="cylinder-sideA-firmware-header">
                      {t('firmware')}
                    </Heading>
                    <Text fontSize="sm" mb={4} data-testid="cylinder-sideA-firmware-text">
                      {data.plugA.firmware ? data.plugA.firmware : t('unknown')}
                    </Text>
                  </>
                )}
                <Heading fontSize="sm" mb={2} data-testid="cylinder-sideA-length-header">
                  {t('length')}
                </Heading>
                <Text
                  fontSize="sm"
                  mb={4}
                  wordBreak="break-all"
                  overflowWrap="break-word"
                  {...noPropertyTextStyle(data.lengthSideB)}
                  data-testid="cylinder-sideA-length-text"
                  {...noPropertyTextStyle(data.lengthSideB)}
                >
                  {data.lengthSideA || t('not_specified')}
                </Text>
              </Box>
              <Heading fontSize="md" mb={2} p={3} bg="blackAlpha.200" data-testid="cylinder-sideB-header">
                {t('cylinder_side_b')}
              </Heading>
              <Box p={3}>
                <Heading fontSize="sm" mb={2} data-testid="cylinder-sideB-type-header">
                  {t('type')}
                </Heading>
                <Flex alignItems="center" mb={4}>
                  <CylinderSideIcon side="RIGHT" sideA={data.plugA.type} sideB={data.plugB?.type} />
                  <Text fontSize="sm" ml={2} data-testid="cylinder-sideB-type-text">
                    {t(data.plugB?.type.toLowerCase())}
                  </Text>
                </Flex>
                {data.plugB.type !== 'MECHANICAL' && (
                  <>
                    <Heading fontSize="sm" mb={2} data-testid="cylinder-sideB-firmware-header">
                      {t('firmware')}
                    </Heading>
                    <Text fontSize="sm" mb={4} data-testid="cylinder-sideB-firmware-text">
                      {data.plugB.firmware ? data.plugB.firmware : t('unknown')}
                    </Text>
                  </>
                )}
                <Heading fontSize="sm" mb={2} data-testid="cylinder-sideB-length-header">
                  {t('length')}
                </Heading>
                <Text
                  fontSize="sm"
                  mb={4}
                  wordBreak="break-all"
                  overflowWrap="break-word"
                  {...noPropertyTextStyle(data.lengthSideB)}
                  data-testid="cylinder-sideB-length-text"
                  {...noPropertyTextStyle(data.lengthSideB)}
                >
                  {data.lengthSideB || t('not_specified')}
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
              <Text fontSize="sm" mb={4} wordBreak="break-all" overflowWrap="break-word">
                {data.location}
              </Text>
              {'group' in data.plugA && data.plugA.group?.name && (
                <>
                  <Heading fontSize="sm" mb={2}>
                    {t('group')}
                  </Heading>
                  <Text fontSize="sm" mb={4} data-testid="cylinder-group-text">
                    {data.plugA.group.name}
                  </Text>
                </>
              )}
              {data.plugA.type !== 'MECHANICAL' && (
                <>
                  <Heading fontSize="sm" mb={2}>
                    {t('firmware')}
                  </Heading>
                  <Text fontSize="sm" mb={4} data-testid="single-cylinder-firmware-text">
                    {data.plugA.firmware ? data.plugA.firmware : t('unknown')}
                  </Text>
                </>
              )}
              <Heading fontSize="sm" mb={2}>
                {t('type')}
              </Heading>
              <Text fontSize="sm" mb={4} data-testid="single-cylinder-type-text">
                {t(data.plugA.type.toLowerCase())}
              </Text>
            </Flex>
            <Flex direction="column" flex="1">
              <Heading fontSize="sm" mb={2}>
                {t('cylinder_model')}
              </Heading>
              <Text
                fontSize="sm"
                mb={4}
                {...noPropertyTextStyle(data.cylinderModel)}
                data-testid="single-cylinder-model-text"
              >
                {data.cylinderModel || t('not_specified')}
              </Text>
              <Heading fontSize="sm" mb={2}>
                {t('length')}
              </Heading>
              <Text
                fontSize="sm"
                mb={4}
                wordBreak="break-all"
                overflowWrap="break-word"
                {...noPropertyTextStyle(data.lengthSideA)}
                data-testid="single-cylinder-length-text"
                {...noPropertyTextStyle(data.lengthSideA)}
              >
                {data.lengthSideA || t('not_specified')}
              </Text>
            </Flex>
          </Stack>
        )}
      </Box>
    </Stack>
  )
}
