import { PermissionLevel, singleKeyholderQuery, systemSettingsQuery } from '@roar/api'
import { EditIcon, KeyholderIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Flex, Heading, Separator, Stack, Text, Tooltip } from '@roar/ui'
import { noPropertyTextStyle } from '@roar/utils'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useParams } from '@tanstack/react-router'

import { ProtectedComponent } from '@/utils'

export const KeyholderInformationTab = () => {
  const { t } = useTranslation()
  const { uuid } = useParams({ from: '/_app/keyholders/$uuid' })

  const { data: systemSettings } = useSuspenseQuery(systemSettingsQuery())
  const { data } = useSuspenseQuery(singleKeyholderQuery(uuid))

  const markAsDeletedEnabled = !!systemSettings?.administrationSettings?.permanentlyDeleteKeyHoldersEnabled
  const deactivateAndDeleteDisabled = data.hasKeys || data.source === 'LDAP' || data.connectPlusStatus === 'ACTIVE'

  const deactivateDisabledMessage =
    data.source === 'LDAP'
      ? t('cannot_deactivate_ldap_employee')
      : data.hasKeys
        ? t('cannot_deactivate_employee_with_keys')
        : data.connectPlusStatus === 'ACTIVE'
          ? t('cannot_deactivate_connect_plus_employee')
          : ''

  const deleteDisabledMessage =
    data.source === 'LDAP'
      ? t('cannot_delete_ldap_employee')
      : data.hasKeys
        ? t('cannot_delete_employee_with_keys')
        : data.connectPlusStatus === 'ACTIVE'
          ? t('cannot_delete_connect_plus_employee')
          : ''

  return (
    <Stack direction="row" gap={6} w="full" my={6} alignItems="stretch">
      <Flex direction="column" justifyContent="flex-start" alignItems="center">
        <Flex
          direction="initial"
          bgColor="brand.200"
          border="1px solid"
          borderColor="primary.light"
          justifyContent="center"
          alignItems="center"
          borderRadius="full"
          p={4}
          mt="0px"
          zIndex={2}
        >
          <KeyholderIcon color="primary.light" fill="primary.light" />
        </Flex>
        <Flex
          direction="column"
          textAlign="center"
          bgColor="white"
          p={14}
          pt={20}
          w="274px"
          h="full"
          borderRadius="lg"
          mt="-2.5rem"
          zIndex={1}
        >
          <Heading fontSize="lg" mb={2}>
            {data.firstName} {data.surname}
          </Heading>
          <Text fontSize="lg" mb={4}>
            {data.identifier}
          </Text>
          <ProtectedComponent requiredPermissions={['EMPLOYEE', PermissionLevel.FULL]}>
            <ProtectedComponent requiredPermissions={['HAND_IN_HAND_OUT', PermissionLevel.FULL]}>
              <Button size="md" mb={4} fontWeight={400}>
                {t('hand_out_key')}
              </Button>
            </ProtectedComponent>
            <ProtectedComponent requiredPermissions={['KEY_HOLDER_DEACTIVATION', PermissionLevel.FULL]}>
              {markAsDeletedEnabled && (
                <Tooltip content={deactivateDisabledMessage} placement="bottom" disabled={!deactivateAndDeleteDisabled}>
                  <Button size="md" mb={4} fontWeight={400} variant="outline" disabled={deactivateAndDeleteDisabled}>
                    {t('deactivate')}
                  </Button>
                </Tooltip>
              )}
            </ProtectedComponent>
            <Tooltip content={deleteDisabledMessage} placement="bottom" disabled={!deactivateAndDeleteDisabled}>
              <Button
                size="md"
                mb={4}
                fontWeight={600}
                variant="outline"
                color="red.700"
                border="1px solid {colors.red.700}"
                _hover={{
                  color: 'red.600',
                  border: '1px solid {colors.red.600}',
                  backgroundColor: 'red.100',
                }}
                backgroundColor="red.100"
                disabled={deactivateAndDeleteDisabled}
              >
                {t('delete')}
              </Button>
            </Tooltip>
          </ProtectedComponent>
        </Flex>
      </Flex>
      <Box bgColor="white" py={9} px={7} w="full" borderRadius="lg" height="auto" flex="1">
        <Flex justifyContent="space-between" alignItems="center" mb={6}>
          <Heading color="brand.600" fontSize="md">
            {t('information')}
          </Heading>
          <ProtectedComponent requiredPermissions={['EMPLOYEE', PermissionLevel.FULL]}>
            <Button variant="outline" size="sm" px={5} onClick={() => {}}>
              <EditIcon color="transparent" /> {t('edit')}
            </Button>
          </ProtectedComponent>
        </Flex>
        <Separator orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
        <Stack direction="row" gap={10}>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2}>
              {t('email')}
            </Heading>
            <Text mb={4} {...noPropertyTextStyle(data.email)}>
              {data.email || t('no_email')}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('phone')}
            </Heading>
            <Text fontSize="md" mb={4} {...noPropertyTextStyle(data.phone)}>
              {data.phone || t('no_phone')}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('company')}
            </Heading>
            <Text mb={4} {...noPropertyTextStyle(data.company)}>
              {data.company || t('no_company')}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('department')}
            </Heading>
            <Text mb={4} {...noPropertyTextStyle(data.department)}>
              {data.department || t('no_department')}
            </Text>
          </Flex>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2}>
              {t('location')}
            </Heading>
            <Text
              fontSize="md"
              mb={4}
              wordBreak="break-all"
              overflowWrap="break-word"
              {...noPropertyTextStyle(data.location)}
            >
              {data.location || t('no_location')}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('street')}
            </Heading>
            <Text mb={4} wordBreak="break-all" overflowWrap="break-word" {...noPropertyTextStyle(data.address.street)}>
              {data.address.street || t('no_street')}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('postcode')}
            </Heading>
            <Text mb={4} wordBreak="break-all" overflowWrap="break-word" {...noPropertyTextStyle(data.address.zipCode)}>
              {data.address.zipCode || t('no_postcode')}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('city')}
            </Heading>
            <Text mb={4} wordBreak="break-all" overflowWrap="break-word" {...noPropertyTextStyle(data.address.city)}>
              {data.address.city || t('no_city')}
            </Text>
          </Flex>
        </Stack>
      </Box>
    </Stack>
  )
}
