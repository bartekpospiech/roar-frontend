import { PermissionLevel, singlePropertyQuery } from '@roar/api'
import { EditIcon, PropertyIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Flex, Heading, Separator, Stack, Tag, Text } from '@roar/ui'
import { noPropertyTextStyle, variantMap } from '@roar/utils'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useParams } from '@tanstack/react-router'

import { ActivateAppUser, DeactivateAppUser } from '@/components'
import { useResendEmail } from '@/hooks'
import { ProtectedComponent } from '@/utils'

type PropertyInformationTabProps = {
  onEditEnter: () => void
}

export const PropertyInformationTab = ({ onEditEnter: onEditClick }: PropertyInformationTabProps) => {
  const { uuid } = useParams({
    from: '/_app/properties/$uuid',
  })
  const { t } = useTranslation()
  const { data, refetch } = useSuspenseQuery(singlePropertyQuery(uuid))

  const { handleResendEmail, isPending: isResendEmailPending } = useResendEmail({ uuid })

  const valueStatus = data.status
  const variant = variantMap[valueStatus] || 'gray'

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
          <PropertyIcon color="primary.light" fill="primary.light" />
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
          <Text fontSize="lg">{data.address.street}</Text>
          <Text fontSize="lg">{data.address.zipCode}</Text>
          <Text fontSize="lg" mb={4}>
            {data.address.city}
          </Text>
          <Tag mb={6} variant={variant} width="auto" alignSelf="center">
            {t(valueStatus)}
          </Tag>
          <ProtectedComponent requiredPermissions={['HAND_IN_HAND_OUT', PermissionLevel.FULL]}>
            <Button size="md" mb={4} fontWeight={400}>
              {t('hand_out_key')}
            </Button>
          </ProtectedComponent>
          {data.tenant ? (
            <ProtectedComponent requiredPermissions={['VISITOR', PermissionLevel.FULL]}>
              <DeactivateAppUser
                disabled={data.managedBy === 'TENANT'}
                propertyEmail={data.email}
                uuid={uuid}
                tenantId={data.tenant.uuid}
                onRevalidate={refetch}
              />
            </ProtectedComponent>
          ) : (
            <ProtectedComponent requiredPermissions={['VISITOR', PermissionLevel.FULL]}>
              <ActivateAppUser
                disabled={Boolean(!data.email)}
                propertyEmail={data.email}
                uuid={uuid}
                emailUnique={data.emailUnique}
                onRevalidate={refetch}
              />
            </ProtectedComponent>
          )}
        </Flex>
      </Flex>
      <Box bgColor="white" py={9} px={7} w="full" borderRadius="lg" height="auto" flex="1">
        <Flex justifyContent="space-between" alignItems="center" mb={6}>
          <Heading color="brand.600" fontSize="md">
            {t('property_details.information')}
          </Heading>
          <ProtectedComponent requiredPermissions={['VISITOR', PermissionLevel.FULL]}>
            <Button variant="outline" size="sm" px={5} onClick={onEditClick}>
              <EditIcon color="transparent" /> {t('edit')}
            </Button>
          </ProtectedComponent>
        </Flex>
        <Separator orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
        <Stack direction="row" gap={10}>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2}>
              {t('property_details.identifier')}
            </Heading>
            <Text mb={4}>{data.identifier}</Text>
            <Heading fontSize="sm" mb={2}>
              {t('email')}
            </Heading>
            <Text fontSize="md" mb={4} {...noPropertyTextStyle(data.email)}>
              {data.email || 'No email'}
            </Text>
            <ProtectedComponent requiredPermissions={['VISITOR', PermissionLevel.FULL]}>
              {data.tenant && (
                <Box mb={4}>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => data.tenant && handleResendEmail(data.tenant.uuid)}
                    loading={isResendEmailPending}
                    loadingText={t('resend_email_loading_text')}
                  >
                    {t('resend_email')}
                  </Button>
                </Box>
              )}
            </ProtectedComponent>
            <Heading fontSize="sm" mb={2}>
              {t('managed_by')}
            </Heading>
            <Text mb={4}>{data.managedBy === 'ADMIN' ? t('landlord') : t('tenant')}</Text>
          </Flex>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2}>
              {t('property_details.location')}
            </Heading>
            <Text
              fontSize="md"
              mb={4}
              wordBreak="break-all"
              overflowWrap="break-word"
              {...noPropertyTextStyle(data.location)}
            >
              {data.location || 'No location'}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('property_details.other_information')}
            </Heading>
            <Text
              mb={4}
              wordBreak="break-all"
              overflowWrap="break-word"
              {...noPropertyTextStyle(data.otherInformation)}
            >
              {data.otherInformation || t('no_other_information')}
            </Text>
          </Flex>
        </Stack>
      </Box>
    </Stack>
  )
}
