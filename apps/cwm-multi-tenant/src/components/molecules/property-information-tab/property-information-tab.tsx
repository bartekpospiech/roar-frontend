import { EditIcon, PropertyIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Flex, Heading, Separator, Spinner, Stack, Tag, Text } from '@roar/ui'
import { formatLabel, noPropertyTextStyle, variantMap } from '@roar/utils'
import { useParams } from 'react-router'

import { requiredPermissions } from '@/app/routes'
import { ActivateAppUser, DeactivateAppUser, ProtectedComponent } from '@/components'
import { useResendEmail, useSingleProperty } from '@/hooks'

type PropertyInformationTabProps = {
  onEditEnter: () => void
}

export const PropertyInformationTab = ({ onEditEnter: onEditClick }: PropertyInformationTabProps) => {
  const { uuid } = useParams<{ uuid: string }>()
  const { t } = useTranslation('properties')

  if (!uuid) {
    return <div>{t('missing_uuid_error', { ns: 'translation' })}</div>
  }

  const { data, isPending, refetch } = useSingleProperty({ uuid })
  const { handleResendEmail, isPending: isResendEmailPending } = useResendEmail({ uuid })

  if (isPending || !data) {
    return (
      <Box mt={10} ml={10}>
        <Spinner size="xs" />
      </Box>
    )
  }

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
          p={14}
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
            {formatLabel(valueStatus)}
          </Tag>
          <Button size="md" mb={4} fontWeight={400}>
            {t('hand_out_key')}
          </Button>
          {data.tenant ? (
            <ProtectedComponent requiredPermissions={requiredPermissions.TENANT_DEACTIVATION}>
              <DeactivateAppUser
                disabled={data.managedBy === 'TENANT'}
                propertyEmail={data.email}
                uuid={uuid}
                tenantId={data.tenant.uuid}
                onRevalidate={refetch}
              />
            </ProtectedComponent>
          ) : (
            <ProtectedComponent requiredPermissions={requiredPermissions.TENANT_ONBOARDING}>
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
          <Button variant="outline" size="sm" px={5} onClick={onEditClick}>
            <EditIcon color="transparent" /> {t('edit')}
          </Button>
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
            <ProtectedComponent requiredPermissions={requiredPermissions.TENANT_ONBOARDING}>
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
              {t('administrator_of_property')}
            </Heading>
            <Text mb={4} textTransform="capitalize">
              {data.managedBy.toLocaleLowerCase()}
            </Text>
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
              {data.otherInformation || 'No other information'}
            </Text>
          </Flex>
        </Stack>
      </Box>
    </Stack>
  )
}
