import { zodResolver } from '@hookform/resolvers/zod'
import { KeyUpdate, PermissionLevel, singleKeyQuery } from '@roar/api'
import { EditIcon, PropertyIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Flex, Heading, KeyIcon, Link, Separator, Stack, Tag, Text, Tooltip } from '@roar/ui'
import { variantMap } from '@roar/utils'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useBlocker, useParams } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import { ConfirmationModal, KeyEditForm, ReportKey, useKeyEditSchema } from '@/components'
import { useEditKey } from '@/hooks'
import { ProtectedComponent } from '@/utils'

export const KeyInformationTab = () => {
  const { uuid } = useParams({ from: '/_app/keys/$uuid' })
  const { data, refetch } = useSuspenseQuery(singleKeyQuery(uuid))
  const { t } = useTranslation()
  const { keyEditSchema } = useKeyEditSchema()
  const [keyEditMode, setKeyEditMode] = useState(false)
  const [isModalOpen, setModalOpen] = useState(false)

  const { etag } = data.headers

  const defaultValues = {
    name: data.name,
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
    ifMatch: etag,
    onSuccess: onSuccessfulEdit,
    onRevalidate: refetch,
  })

  useEffect(() => {
    reset(defaultValues)
  }, [data])

  const variant = variantMap[data?.status || 'IN_STOCK']
  const propertyManageByTenant =
    data?.handedOutTo && 'managedBy' in data.handedOutTo && data.handedOutTo.managedBy === 'TENANT'

  const {
    proceed,
    reset: blockerReset,
    status,
  } = useBlocker({
    shouldBlockFn: ({ current, next }) =>
      isDirty && (current.pathname !== next.pathname || current.search !== next.search),
    withResolver: true,
  })

  useEffect(() => {
    status === 'blocked' && setModalOpen(true)
  }, [status])

  const handleLeavePage = () => {
    if (status === 'blocked') {
      proceed()
    }

    setKeyEditMode(false)
    reset(defaultValues)
  }

  const handleKeepEditing = () => status === 'blocked' && blockerReset()

  return (
    <Stack direction="row" gap={6} w="full" my={6} alignItems="stretch">
      <Flex direction="column" justifyContent="flex-start" alignItems="center">
        <Flex direction="initial" justifyContent="center" alignItems="center" p={4} mt="0px" zIndex={2}>
          <KeyIcon type={data.type} bluetoothSupported={data?.bluetoothSupported} size={14} />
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
            <Heading fontSize="lg" mb={2} data-testid="key-edit-name-field">
              {data?.name}
            </Heading>
          )}
          <Text fontSize="lg" mb={4}>
            {data?.marking}
          </Text>
          <Tag mb={6} variant={variant} width="auto" alignSelf="center">
            {t(data?.status)}
          </Tag>
          <ProtectedComponent requiredPermissions={['HAND_IN_HAND_OUT', PermissionLevel.FULL]}>
            {data?.status === 'HANDED_OUT' && (
              <Button size="md" mb={4}>
                {t('hand_in_key_title')}
              </Button>
            )}
          </ProtectedComponent>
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
                    data-testid="save-key-button"
                  >
                    {t('save')}
                  </Button>
                </Box>
              </Tooltip>
            </Flex>
          ) : (
            <ProtectedComponent requiredPermissions={['KEY', PermissionLevel.FULL]}>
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
                    data-testid="edit-key-button"
                  >
                    <EditIcon color="transparent" /> {t('edit')}
                  </Button>
                </Box>
              </Tooltip>
            </ProtectedComponent>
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
              {t(data?.type.toLowerCase())}
            </Text>
            {data?.type !== 'MECHANICAL' && (
              <>
                <Heading fontSize="sm" mb={2}>
                  {t('firmware')}
                </Heading>
                <Text fontSize="sm" mb={4}>
                  {data?.firmwareVersion}
                </Text>
              </>
            )}
          </Flex>
          <Flex direction="column" flex="1">
            {data.handedOutTo && (
              <>
                <Heading fontSize="sm" mb={2}>
                  {t('assigned_to')}
                </Heading>
                <Flex alignItems="center" alignContent="center" mb={4}>
                  {data?.handedOutTo?.type === 'EMPLOYEE' ? (
                    <Text fontSize="sm">{data?.handedOutTo ? data?.handedOutTo?.displayName : t('unassigned')}</Text>
                  ) : (
                    <>
                      <Flex bg="{colors.brand.100}" mr={2} rounded="full" p={2}>
                        <PropertyIcon color="primary.light" fill="primary.light" w={6} h={6} />
                      </Flex>
                      <Link
                        href="/properties/$uuid"
                        params={{
                          uuid: data.handedOutTo.uuid,
                        }}
                        fontSize="sm"
                        color="primary.light"
                        aria-label={data?.handedOutTo?.displayName}
                      >
                        {data?.handedOutTo ? data?.handedOutTo?.displayName : t('unassigned')}
                      </Link>
                    </>
                  )}
                </Flex>
              </>
            )}
            {data?.type === 'DYNAMIC' && (
              <>
                <Heading fontSize="sm" mb={2}>
                  {t('current_local_size')}
                </Heading>
                <Text fontSize="sm" mb={4}>
                  {data?.maxLoalSize ? `${data?.currentLoalSize} / ${data?.maxLoalSize}` : data?.currentLoalSize}
                </Text>
              </>
            )}

            {data?.handedOutTo?.type === 'VISITOR' && 'managedBy' in data.handedOutTo && (
              <>
                <Heading fontSize="sm" mb={2}>
                  {t('managed_by')}
                </Heading>
                <Text fontSize="sm" mb={4}>
                  {data.handedOutTo.managedBy === 'ADMIN' ? t('landlord') : t('tenant')}
                </Text>
              </>
            )}
          </Flex>
        </Stack>
      </Box>
    </Stack>
  )
}
