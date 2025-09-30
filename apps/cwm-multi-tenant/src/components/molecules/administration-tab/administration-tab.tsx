import { useTranslation } from '@roar/locales'
import { Card, Flex, Stack, Text } from '@roar/ui'

import type { SystemSettings } from '@roar/api'

import { csvDelimiter } from '../administration-edit-tab/administration-edit-tab.schema'

type AdministrationTabProps = {
  data: SystemSettings['administrationSettings']
}

export const AdministrationTab = ({ data }: AdministrationTabProps): React.JSX.Element => {
  const { t } = useTranslation('settings')
  const csv_delimiter = csvDelimiter.find(symbol => symbol.value === data?.globalExportDelimiter)?.label
  return (
    <Card height="auto">
      <Flex gap={12}>
        <Stack gap={6} w="full">
          {/* <Flex align="center">
            <Flex flex="1">
              <Text fontWeight="semibold" fontSize="sm">
                {t('system_settings.default_days_overdue')}
              </Text>
            </Flex>
            <Flex flex="1">
              <Text fontSize="sm">{data?.defaultDaysInOverdueKeySearch}</Text>
            </Flex>
          </Flex> */}
          <Flex align="center">
            <Flex flex="1">
              <Text fontWeight="semibold" fontSize="sm">
                {t('system_settings.key_receipts')}
              </Text>
            </Flex>
            <Flex flex="1">
              <Text fontSize="sm">
                {data?.useCombinedKeyReceipts === true
                  ? t('system_settings.key_receipts_combined')
                  : t('system_settings.key_receipts_separate')}
              </Text>
            </Flex>
          </Flex>
          <Flex align="center">
            <Flex flex="1">
              <Text fontWeight="semibold" fontSize="sm">
                {t('system_settings.external_links_root')}
              </Text>
            </Flex>
            <Flex flex="1">
              <Text fontSize="sm">{data?.externalLinksRootUrl}</Text>
            </Flex>
          </Flex>
          <Flex align="center">
            <Flex flex="1">
              <Text fontWeight="semibold" fontSize="sm">
                {t('system_settings.csv_delimiter')}
              </Text>
            </Flex>
            <Flex flex="1">
              <Text fontSize="sm">{csv_delimiter}</Text>
            </Flex>
          </Flex>
          <Flex align="center">
            <Flex flex="1">
              <Text fontWeight="semibold" fontSize="sm">
                {t('system_settings.audit_trails_and_events')}
              </Text>
            </Flex>
            <Flex flex="1">
              <Text fontSize="sm">
                {t('system_settings.delete_after_days', {
                  days: data?.removeAuditTrailsAndEventsOlderThanDays ?? '—',
                })}
              </Text>
            </Flex>
          </Flex>
          <Flex align="center">
            <Flex flex="1">
              <Text fontWeight="semibold" fontSize="sm">
                {t('system_settings.when_deleting_employees')}
              </Text>
            </Flex>
            <Flex flex="1">
              <Text fontSize="sm">
                {data?.permanentlyDeleteKeyHoldersEnabled === true
                  ? t('system_settings.delete_permanently')
                  : t('mark_as_deleted')}
              </Text>
            </Flex>
          </Flex>
        </Stack>
        <Stack gap={6} w="full">
          <Flex align="center">
            <Flex flex="1">
              <Text fontWeight="semibold" fontSize="sm">
                {t('system_settings.collect_login_date')}
              </Text>
            </Flex>
            <Flex flex="1">
              <Text fontSize="sm">
                {data?.collectLastLoginDateTimeEnabled === true
                  ? t('system_settings.collect_login_enabled')
                  : t('system_settings.collect_login_disabled')}
              </Text>
            </Flex>
          </Flex>
          <Flex align="center">
            <Flex flex="1">
              <Text fontWeight="semibold" fontSize="sm">
                {t('system_settings.cylinder_custom_fields')}
              </Text>
            </Flex>
            <Flex flex="1">
              <Text fontSize="sm">
                {data?.cylinderCustomFields.length === 0
                  ? t('system_settings.collect_login_disabled')
                  : t('system_settings.collect_login_enabled')}
              </Text>
            </Flex>
          </Flex>
          {/* <Flex align="center">
            <Flex flex="1">
              <Text fontWeight="semibold" fontSize="sm">
                {t('system_settings.initial_cylinder_domain')}
              </Text>
            </Flex>
            <Flex flex="1">
              <Text fontSize="sm">{data?.initialCylinderDomain.name}</Text>
            </Flex>
          </Flex>
          <Flex align="center">
            <Flex flex="1">
              <Text fontWeight="semibold" fontSize="sm">
                {t('system_settings.initial_person_domain')}
              </Text>
            </Flex>
            <Flex flex="1">
              <Text fontSize="sm">{data?.initialPersonDomain.name}</Text>
            </Flex>
          </Flex>
          <Flex align="center">
            <Flex flex="1">
              <Text fontWeight="semibold" fontSize="sm">
                {t('system_settings.initial_key_domain')}
              </Text>
            </Flex>
            <Flex flex="1">
              <Text fontSize="sm">{data?.initialKeyDomain.name}</Text>
            </Flex>
          </Flex> */}
        </Stack>
      </Flex>
    </Card>
  )
}
