import { zodResolver } from '@hookform/resolvers/zod'
import { CylinderDetails, CylinderDetailsUpdate } from '@roar/api'
import { useTranslation } from '@roar/locales'
import {
  Box,
  Button,
  CylinderIcon,
  CylinderSideIcon,
  Flex,
  Form,
  Heading,
  Input,
  Separator,
  Stack,
  Tag,
  Text,
  Tooltip,
} from '@roar/ui'
import { formatLabel, variantMap } from '@roar/utils'
import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useBlocker } from 'react-router'

import { ConfirmationModal } from '@/components'

import { CylinderEditFields, CylinderEditLabels } from './cylinder-edit.enum'
import { useCylinderInformationSchema } from './use-cylinder-edit.schema'

type CylinderEditFormProps = {
  onEditExit: () => void
  onSubmit: (data: CylinderDetailsUpdate) => void
  isPending: boolean
  data: CylinderDetails
}

export const CylinderEditForm = ({ onEditExit, onSubmit, isPending, data: cylinder }: CylinderEditFormProps) => {
  const { t } = useTranslation('cylinders')
  const { cylinderInformationSchema } = useCylinderInformationSchema()
  const [isModalOpen, setModalOpen] = useState(false)

  const defaultValues = useMemo(
    () => ({
      location: cylinder.location ?? '',
      name: cylinder.name ?? '',
      lengthSideA: cylinder.lengthSideA ?? '',
      lengthSideB: cylinder.lengthSideB ?? '',
    }),
    [cylinder.location, cylinder.name, cylinder.lengthSideA, cylinder.lengthSideB]
  )

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors, touchedFields, isDirty, dirtyFields },
  } = useForm<CylinderDetailsUpdate>({
    defaultValues,
    resolver: zodResolver(cylinderInformationSchema),
    mode: 'onBlur',
    shouldUnregister: false,
    shouldFocusError: true,
  })

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && (currentLocation.pathname !== nextLocation.pathname || currentLocation.search !== nextLocation.search)
  )

  useEffect(() => {
    if (blocker.state === 'blocked') {
      setModalOpen(!isModalOpen)
    }
  }, [blocker.state])

  useEffect(() => {
    reset(defaultValues)
  }, [reset, cylinder])

  const getDirtyValues = (values: CylinderDetailsUpdate) =>
    (Object.keys(dirtyFields) as (keyof CylinderDetailsUpdate)[]).reduce(
      (acc, k) => ({ ...acc, [k]: (dirtyFields as Partial<CylinderDetailsUpdate>)[k] ? values[k] : undefined }),
      {} as Partial<CylinderDetailsUpdate>
    )

  const valueStatus = cylinder.status
  const variant = variantMap[valueStatus] || 'gray'

  const handleLeavePage = () => {
    if (blocker.state === 'blocked') {
      blocker.proceed()
    }

    reset(defaultValues)
    onEditExit()
  }

  const handleKeepEditing = () => {
    if (blocker.state === 'blocked') {
      blocker.reset()
    }
  }

  return (
    <Form onSubmit={handleSubmit(data => onSubmit(getDirtyValues(data)))}>
      <Stack direction="row" gap={6} w="full" my={6} alignItems="stretch">
        <Flex direction="column" justifyContent="flex-start" alignItems="center">
          <Flex direction="initial" justifyContent="center" alignItems="center" mt="0px" zIndex={2}>
            <CylinderIcon
              doubleCylinder={!!cylinder?.plugB}
              sideA={cylinder?.plugA.type}
              sideB={cylinder?.plugB?.type}
              w={16}
              h={16}
            />
          </Flex>
          <Flex
            direction="column"
            bgColor="white"
            p={6}
            pt={20}
            w="274px"
            h="full"
            borderRadius="lg"
            mt="-2.5rem"
            zIndex={1}
          >
            <Heading fontSize="sm" mb={2}>
              {`${t(CylinderEditLabels.NAME)}*`}
            </Heading>
            <Input
              id={CylinderEditFields.NAME}
              variant="outline"
              size="md"
              {...register('name')}
              touched={'name' in touchedFields}
              error={errors.name && errors.name.message}
              data-testid="cylinder-name-input"
            />
            <Text fontSize="lg" my={4} textAlign="center">
              {cylinder.marking}
            </Text>
            <Tag mb={6} variant={variant} width="auto" alignSelf="center">
              {formatLabel(valueStatus)}
            </Tag>
          </Flex>
        </Flex>
        <Box bgColor="white" py={9} px={7} w="full" borderRadius="lg" height="auto" flex="1">
          <Flex alignItems="center" justifyContent="space-between" mb={6}>
            <Heading color="brand.600" fontSize="md">
              {t('information')}
            </Heading>
            <Flex gap={2}>
              <ConfirmationModal
                isDirty={isDirty}
                isOpen={isModalOpen}
                onOpenChange={setModalOpen}
                onLeavePage={handleLeavePage}
                onKeepEditing={handleKeepEditing}
              />
              <Tooltip content={t('no_saved_changes')} placement="bottom" disabled={isDirty}>
                <Box>
                  <Button
                    variant="solid"
                    type="submit"
                    size="sm"
                    px={5}
                    loading={isPending}
                    disabled={!isDirty}
                    data-testid="edit-save-button"
                  >
                    {t('save')}
                  </Button>
                </Box>
              </Tooltip>
            </Flex>
          </Flex>
          <Separator orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
          <Stack direction="row" gap={10}>
            <Flex direction="column" flex="1">
              <Heading fontSize="sm" mb={2}>
                {t(CylinderEditLabels.LOCATION)}
              </Heading>
              <Input
                id={CylinderEditFields.LOCATION}
                variant="outline"
                size="md"
                {...register('location')}
                touched={'location' in touchedFields}
                error={errors.location && errors.location.message}
                data-testid="cylinder-location-input"
              />
              {cylinder.plugA && 'group' in cylinder.plugA && cylinder.plugA.group?.name && (
                <>
                  <Heading fontSize="sm" my={2}>
                    {t('group')}
                  </Heading>
                  <Text fontSize="sm" mb={4}>
                    {cylinder.plugA.group.name}
                  </Text>
                </>
              )}
              {cylinder?.plugB ? (
                <>
                  <Heading fontSize="sm" mb={2} fontWeight="800">
                    {t('cylinder_model')}
                  </Heading>
                  <Text fontSize="sm" mb={4}>
                    {cylinder.cylinderModel || t('not_specified')}
                  </Text>
                </>
              ) : (
                <>
                  {cylinder.plugA.type !== 'MECHANICAL' && (
                    <>
                      <Heading fontSize="sm" mb={2}>
                        {t('firmware')}
                      </Heading>
                      <Text fontSize="sm" mb={4}>
                        {cylinder.plugA.firmware ? cylinder.plugA.firmware : t('unknown', { ns: 'translation' })}
                      </Text>
                    </>
                  )}
                  <Heading fontSize="sm" mb={2}>
                    {t('type')}
                  </Heading>
                  <Text fontSize="sm" mb={4}>
                    {t(cylinder.plugA.type.toLowerCase())}
                  </Text>
                </>
              )}
            </Flex>
            <Flex direction="column" flex="1">
              {cylinder?.plugB ? (
                <>
                  <Heading fontSize="md" mb={2} p={3} bg="blackAlpha.200">
                    {t('cylinder_side_a')}
                  </Heading>
                  <Box p={3}>
                    <Heading fontSize="sm" mb={2}>
                      {t('type')}
                    </Heading>
                    <Flex alignItems="center" mb={4}>
                      <CylinderSideIcon side="LEFT" sideA={cylinder.plugA.type} sideB={cylinder.plugB?.type} />
                      <Text fontSize="sm" ml={2}>
                        {t(cylinder.plugA.type.toLowerCase())}
                      </Text>
                    </Flex>
                    {cylinder.plugA.type !== 'MECHANICAL' && (
                      <>
                        <Heading fontSize="sm" mb={2}>
                          {t('firmware')}
                        </Heading>
                        <Text fontSize="sm" mb={4}>
                          {cylinder.plugA.firmware ? cylinder.plugA.firmware : t('unknown', { ns: 'translation' })}
                        </Text>
                      </>
                    )}
                    <Heading fontSize="sm" mb={2}>
                      {t(CylinderEditLabels.LENGTH)}
                    </Heading>
                    <Input
                      id={CylinderEditFields.LENGTH_SIDE_A}
                      variant="outline"
                      size="md"
                      {...register('lengthSideA')}
                      touched={'lengthSideA' in touchedFields}
                      error={errors.lengthSideA && errors.lengthSideA.message}
                      data-testid="cylinder-length-side-a-input"
                    />
                  </Box>
                  <Heading fontSize="md" mb={2} p={3} bg="blackAlpha.200">
                    {t('cylinder_side_b')}
                  </Heading>
                  <Box p={3}>
                    <Heading fontSize="sm" mb={2}>
                      {t('type')}
                    </Heading>
                    <Flex alignItems="center" mb={4}>
                      <CylinderSideIcon side="RIGHT" sideA={cylinder.plugA.type} sideB={cylinder.plugB?.type} />
                      <Text fontSize="sm" ml={2}>
                        {t(cylinder.plugB?.type.toLowerCase())}
                      </Text>
                    </Flex>
                    {cylinder.plugB.type !== 'MECHANICAL' && (
                      <>
                        <Heading fontSize="sm" mb={2}>
                          {t('firmware')}
                        </Heading>
                        <Text fontSize="sm" mb={4}>
                          {cylinder.plugB.firmware ? cylinder.plugB.firmware : t('unknown', { ns: 'translation' })}
                        </Text>
                      </>
                    )}
                    <Heading fontSize="sm" mb={2}>
                      {t(CylinderEditLabels.LENGTH)}
                    </Heading>
                    <Input
                      id={CylinderEditFields.LENGTH_SIDE_B}
                      variant="outline"
                      size="md"
                      {...register('lengthSideB')}
                      touched={'lengthSideB' in touchedFields}
                      error={errors.lengthSideB && errors.lengthSideB.message}
                      data-testid="cylinder-length-side-b-input"
                    />
                  </Box>
                </>
              ) : (
                <>
                  <Heading fontSize="sm" mb={2} fontWeight="800">
                    {t('cylinder_model')}
                  </Heading>
                  <Text fontSize="sm" mb={4}>
                    {cylinder.cylinderModel || t('not_specified')}
                  </Text>
                  <Heading fontSize="sm" mb={2}>
                    {t(CylinderEditLabels.LENGTH)}
                  </Heading>
                  <Input
                    id={CylinderEditFields.LENGTH_SIDE_A}
                    variant="outline"
                    size="md"
                    {...register('lengthSideA')}
                    touched={'lengthSideA' in touchedFields}
                    error={errors.lengthSideA && errors.lengthSideA.message}
                    data-testid="cylinder-length-side-a-input"
                  />
                </>
              )}
            </Flex>
          </Stack>
        </Box>
      </Stack>
    </Form>
  )
}
