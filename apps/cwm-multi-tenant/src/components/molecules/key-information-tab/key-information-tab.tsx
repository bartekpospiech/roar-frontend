import { zodResolver } from '@hookform/resolvers/zod'
import { KeyUpdate } from '@roar/api'
import { EditIcon, KeyDynamicIcon, KeyNormalIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Flex, Heading, Separator, Spinner, Stack, Tag, Text, Tooltip } from '@roar/ui'
import { formatLabel, variantMap } from '@roar/utils'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useBlocker, useParams } from 'react-router'

import { ConfirmationModal, KeyEditForm, ReportKey, useKeyEditSchema } from '@/components'
import { useEditKey, useSingleKey } from '@/hooks'

import { iconStyle } from './key-information-tab.styles'

export const KeyInformationTab = (): React.JSX.Element => {
  const { uuid = '' } = useParams<{ uuid: string }>()
  const { data, isPending, etag, refetch } = useSingleKey({ uuid })
  const { t } = useTranslation(['keys', 'translation'])
  const { keyEditSchema } = useKeyEditSchema()
  const [keyEditMode, setKeyEditMode] = useState(false)
  const [isModalOpen, setModalOpen] = useState(false)

  const defaultValues = {
    name: data?.name ?? '',
  }

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors, touchedFields, isDirty },
  } = useForm<KeyUpdate>({
    defaultValues,
    resolver: zodResolver(keyEditSchema),
  })

  const onSuccessfulEdit = () => {
    setKeyEditMode(false)
    refetch()
  }

  const { handleEditKey, isPending: editKeyPending } = useEditKey({
    uuid,
    ifMatch: etag ?? '',
    onSuccess: onSuccessfulEdit,
    onRevalidate: refetch,
  })

  useEffect(() => {
    reset(defaultValues)
  }, [data])

  const variant = variantMap[data?.status || 'IN_STOCK']
  const propertyManageByTenant =
    data?.assignedTo && 'managedBy' in data.assignedTo && data.assignedTo.managedBy === 'TENANT'

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && (currentLocation.pathname !== nextLocation.pathname || currentLocation.hash !== nextLocation.hash)
  )

  useEffect(() => {
    blocker.state === 'blocked' && setModalOpen(true)
  }, [blocker.state])

  const handleLeavePage = () => {
    if (blocker.state === 'blocked') {
      blocker.proceed()
    }

    setKeyEditMode(false)
    reset(defaultValues)
  }

  const handleKeepEditing = () => blocker.state === 'blocked' && blocker.reset()

  if (isPending || !data) {
    return (
      <Box mt={10} ml={10}>
        <Spinner size="xs" />
      </Box>
    )
  }

  return (
    <Stack direction="row" gap={6} w="full" my={6} alignItems="stretch">
      <Flex direction="column" justifyContent="flex-start" alignItems="center">
        <Flex direction="initial" justifyContent="center" alignItems="center" p={4} mt="0px" zIndex={2}>
          {data?.type === 'DYNAMIC' ? <KeyDynamicIcon {...iconStyle} /> : <KeyNormalIcon {...iconStyle} />}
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
          {keyEditMode ? (
            <KeyEditForm register={register} errors={errors} touchedFields={touchedFields} />
          ) : (
            <Heading fontSize="lg" mb={2}>
              {data?.name}
            </Heading>
          )}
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
          <ReportKey
            status={data.status}
            uuid={data.uuid}
            ifMatch={data.headers.etag}
            onRevalidate={refetch}
            managedByTenant={propertyManageByTenant}
          />
        </Flex>
      </Flex>
      <Box bgColor="white" py={9} px={7} w="full" borderRadius="lg" height="auto" flex={1}>
        <Flex justifyContent="space-between" alignItems="center" mb={6}>
          <Heading color="brand.600" fontSize="md">
            {t('information')}
          </Heading>
          {keyEditMode ? (
            <Flex gap={2}>
              <ConfirmationModal
                isOpen={isModalOpen}
                isDirty={isDirty}
                onOpenChange={setModalOpen}
                onLeavePage={handleLeavePage}
                onKeepEditing={handleKeepEditing}
              />
              <Tooltip content={t('no_saved_changes')} placement="bottom" disabled={isDirty}>
                <Box>
                  <Button
                    variant="solid"
                    size="sm"
                    px={5}
                    onClick={handleSubmit(data => handleEditKey(data))}
                    disabled={!isDirty}
                    loading={editKeyPending}
                  >
                    {t('save', { ns: 'translation' })}
                  </Button>
                </Box>
              </Tooltip>
            </Flex>
          ) : (
            <Tooltip
              content={t('edit_key_form.edit_key_blocked')}
              placement="bottom"
              disabled={!propertyManageByTenant}
            >
              <Box>
                <Button
                  variant="outline"
                  size="sm"
                  px={5}
                  onClick={() => setKeyEditMode(true)}
                  disabled={propertyManageByTenant}
                >
                  <EditIcon color="transparent" /> {t('edit', { ns: 'translation' })}
                </Button>
              </Box>
            </Tooltip>
          )}
        </Flex>
        <Separator orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
        <Stack direction="row" gap={6}>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2} fontWeight="bold">
              {t('second_marking')}
            </Heading>
            <Text fontSize="sm" mb={4}>
              {data?.secondMarking ?? t('no_second_marking')}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('type')}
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
