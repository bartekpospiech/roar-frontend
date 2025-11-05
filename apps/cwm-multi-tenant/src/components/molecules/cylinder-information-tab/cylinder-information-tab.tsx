import { EditIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import {
  Box,
  Button,
  CylinderIcon,
  CylinderSideIcon,
  Flex,
  Heading,
  Separator,
  Spinner,
  Stack,
  Tag,
  Text,
} from '@roar/ui'
import { formatLabel, noPropertyTextStyle, variantMap } from '@roar/utils'
import { useParams } from 'react-router'

import { requiredPermissions } from '@/app/routes'
import { ProtectedComponent } from '@/components/atoms'
import { useSingleCylinder } from '@/hooks'

type CylinderInformationTabProps = {
  onEnterClick: () => void
}

export const CylinderInformationTab = ({ onEnterClick: onEditClick }: CylinderInformationTabProps) => {
  const { uuid } = useParams<{ uuid: string }>()
  const { t } = useTranslation(['cylinders', 'translation'])
  if (!uuid) {
    return <div>Error: Cylinder UUID is required</div>
  }
  const { data, isPending } = useSingleCylinder({ uuid })

  if (isPending || !data) {
    return (
      <Box mt={10} ml={10}>
        <Spinner size="xs" />
      </Box>
    )
  }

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
          <Heading fontSize="lg" mb={2} wordBreak="break-all" overflowWrap="break-word">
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
          <ProtectedComponent requiredPermissions={requiredPermissions.CYLINDER_EDIT}>
            <Button variant="outline" size="sm" px={5} onClick={onEditClick} data-testid="edit-cylinder-button">
              <EditIcon color="transparent" /> {t('edit', { ns: 'translation' })}
            </Button>
          </ProtectedComponent>
        </Flex>
        <Separator orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
        {data?.plugB ? (
          <Stack direction="row" gap={6}>
            <Flex direction="column" flex="1">
              <Heading fontSize="sm" mb={2}>
                {t('location')}
              </Heading>
              <Text fontSize="sm" mb={4} wordBreak="break-all" overflowWrap="break-word">
                {data?.location !== '' ? data.location : ''}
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
              <Heading fontSize="sm" mb={2} fontWeight="800">
                {t('cylinder_model')}
              </Heading>
              <Text fontSize="sm" mb={4} {...noPropertyTextStyle(data.lengthSideB)}>
                {data.cylinderModel || t('not_specified')}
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
                  <CylinderSideIcon side="LEFT" sideA={data.plugA.type} sideB={data.plugB?.type} />
                  <Text fontSize="sm" ml={2}>
                    {t(data.plugA.type.toLowerCase())}
                  </Text>
                </Flex>
                {data.plugA.type !== 'MECHANICAL' && (
                  <>
                    <Heading fontSize="sm" mb={2}>
                      {t('firmware')}
                    </Heading>
                    <Text fontSize="sm" mb={4}>
                      {data.plugA.firmware ? data.plugA.firmware : t('unknown', { ns: 'translation' })}
                    </Text>
                  </>
                )}
                <Heading fontSize="sm" mb={2}>
                  {t('length')}
                </Heading>
                <Text
                  fontSize="sm"
                  mb={4}
                  wordBreak="break-all"
                  overflowWrap="break-word"
                  {...noPropertyTextStyle(data.lengthSideB)}
                >
                  {data.lengthSideA || t('not_specified')}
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
                  <CylinderSideIcon side="RIGHT" sideA={data.plugA.type} sideB={data.plugB?.type} />
                  <Text fontSize="sm" ml={2}>
                    {t(data.plugB?.type.toLowerCase())}
                  </Text>
                </Flex>
                {data.plugB.type !== 'MECHANICAL' && (
                  <>
                    <Heading fontSize="sm" mb={2}>
                      {t('firmware')}
                    </Heading>
                    <Text fontSize="sm" mb={4}>
                      {data.plugB.firmware ? data.plugB.firmware : t('unknown', { ns: 'translation' })}
                    </Text>
                  </>
                )}
                <Heading fontSize="sm" mb={2}>
                  {t('length')}
                </Heading>
                <Text
                  fontSize="sm"
                  mb={4}
                  wordBreak="break-all"
                  overflowWrap="break-word"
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
                  <Text fontSize="sm" mb={4}>
                    {data.plugA.group.name}
                  </Text>
                </>
              )}
              {data.plugA.type !== 'MECHANICAL' && (
                <>
                  <Heading fontSize="sm" mb={2}>
                    {t('firmware')}
                  </Heading>
                  <Text fontSize="sm" mb={4}>
                    {data.plugA.firmware ? data.plugA.firmware : t('unknown', { ns: 'translation' })}
                  </Text>
                </>
              )}
              <Heading fontSize="sm" mb={2}>
                {t('type')}
              </Heading>
              <Text fontSize="sm" mb={4}>
                {t(data.plugA.type.toLowerCase())}
              </Text>
            </Flex>
            <Flex direction="column" flex="1">
              <Heading fontSize="sm" mb={2}>
                {t('cylinder_model')}
              </Heading>
              <Text fontSize="sm" mb={4} {...noPropertyTextStyle(data.cylinderModel)}>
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
