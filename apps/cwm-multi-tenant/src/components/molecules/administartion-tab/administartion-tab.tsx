import { ArrowCircleIcon, EditIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Button, Card, Checkbox, Flex, Grid, Input, Select, Text, useControllableState } from '@roar/ui'
import { useRecoilState } from 'recoil'

import { DeletePerson, EditableButton, PrintReceipts, TimeReach } from '@/components'
import { systemSettingsStore, SystemSettingsStoreProps } from '@/store'

export const AdministartionTab = () => {
  const [administartionSettings, setAdministartionSettings] =
    useRecoilState<SystemSettingsStoreProps>(systemSettingsStore)
  const { t } = useTranslation()
  const [overdueKey, setOverdueKey] = useControllableState({
    defaultValue: 0,
    onChange: value => {
      setAdministartionSettings(prev => ({ ...prev, overdueKey: value }))
    },
    value: administartionSettings.overdueKey,
  })
  const [removeAuditTrails, setRemoveAuditTrails] = useControllableState({
    defaultValue: 0,
    onChange: value => {
      setAdministartionSettings(prev => ({ ...prev, removeAuditTrails: value }))
    },
    value: administartionSettings.removeAuditTrails,
  })
  const [printReceipts, setPrintReceipts] = useControllableState({
    defaultValue: 'separately',
    onChange: value => {
      setAdministartionSettings(prev => ({ ...prev, printReceipts: value }))
    },
    value: administartionSettings.printReceipts,
  })
  const [deletePerson, setDeletePerson] = useControllableState({
    defaultValue: 'permanently',
    onChange: value => {
      setAdministartionSettings(prev => ({ ...prev, deletePerson: value }))
    },
    value: administartionSettings.deletePerson,
  })
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [userLanguage, setUserLanguage] = useControllableState<{ label: string; value: string; id: string } | null>({
    defaultValue: null,
    onChange: value => {
      setAdministartionSettings(prev => ({ ...prev, userLanguage: value?.value ?? null }))
    },
  })
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [csvDlimiter, setCsvDelimiter] = useControllableState<{ label: string; value: string; id: string } | null>({
    defaultValue: null,
    onChange: value => {
      setAdministartionSettings(prev => ({ ...prev, csvDelimiter: value?.value ?? null }))
    },
  })
  const [externalLinksRoot, setExternalLinksRoot] = useControllableState({
    defaultValue: '',
    onChange: value => {
      setAdministartionSettings(prev => ({ ...prev, externalLinksRoot: value }))
    },
    value: administartionSettings.externalLinksRoot,
  })
  const [collectLoginDate, setCollectLoginDate] = useControllableState({
    defaultValue: false,
    onChange: value => {
      setAdministartionSettings(prev => ({ ...prev, collectLoginDate: value }))
    },
    value: administartionSettings.collectLoginDate,
  })

  return (
    <>
      <Card isStepper={false} height="auto">
        <Grid templateColumns="repeat(2, 1fr)" gap={4}>
          <TimeReach
            title={t('system_settings.overdue_time')}
            value={overdueKey > 730 ? 730 : overdueKey}
            onChange={e => setOverdueKey(Number(e.target.value))}
          />
          <TimeReach
            title={t('system_settings.remove_audit_trail')}
            value={removeAuditTrails > 730 ? 730 : removeAuditTrails}
            onChange={e => setRemoveAuditTrails(Number(e.target.value))}
            description={t('system_settings.zero_audit_trail')}
          />
          <PrintReceipts value={printReceipts} onChange={setPrintReceipts} />
          <DeletePerson value={deletePerson} onChange={setDeletePerson} />
        </Grid>
      </Card>
      <Card isStepper={false} height="auto">
        <Grid templateColumns="repeat(2, 35%)" gap={8}>
          <Select
            label={t('user_messaging_language')}
            options={[
              { value: 'en', label: 'English', id: crypto.randomUUID() },
              { value: 'de', label: 'Deutsch', id: crypto.randomUUID() },
            ]}
            name="user-messaging-language"
            id="user-messaging-language"
            placeholder={t('user_messaging_language')}
            onChange={value => setUserLanguage(value)}
          />
          <Select
            label={t('csv_delimiter')}
            options={[
              { value: ',', label: 'Comma', id: crypto.randomUUID() },
              { value: ';', label: 'Semicolon', id: crypto.randomUUID() },
              { value: '|', label: 'Pipe', id: crypto.randomUUID() },
            ]}
            name="csv-delimiter"
            id="csv-delimiter"
            placeholder={t('csv_delimiter')}
            onChange={value => setCsvDelimiter(value)}
          />
          <Input
            variant="outline"
            size="md"
            placeholder={t('system_settings.external_links_root')}
            label={t('system_settings.external_links_root')}
            id="external-links-root"
            name="external-links-root"
            value={externalLinksRoot}
            onChange={e => setExternalLinksRoot(e.target.value)}
          />
        </Grid>
      </Card>
      <Card isStepper={false} height="auto">
        <Grid templateColumns={{ base: 'repeat(1, 1fr)', lg: 'repeat(2, 1fr)' }} gap={8}>
          <Flex direction="column">
            <Flex gap={4} mb={8}>
              <Text fontSize="sm" fontWeight="semibold">
                {t('system_settings.collect_login_date')}
              </Text>
              <Checkbox size="lg" isChecked={collectLoginDate} onChange={e => setCollectLoginDate(e.target.checked)} />
            </Flex>
            <Flex gap={4} mb={4} align="center">
              <Text fontSize="sm" fontWeight="semibold">
                {t('system_settings.cylinder_custom_fields')}
              </Text>
              <Button size="md" rightIcon={<EditIcon />}>
                {t('configure')}
              </Button>
            </Flex>
          </Flex>
          <Flex direction="column" w="full">
            <EditableButton
              title={t('system_settings.cylinder_domain')}
              icon={<ArrowCircleIcon />}
              defaultValue="Cylinder domain"
            />
            <EditableButton
              title={t('system_settings.person_domain')}
              icon={<ArrowCircleIcon />}
              defaultValue="Person domain"
            />
            <EditableButton
              title={t('system_settings.key_domain')}
              icon={<ArrowCircleIcon />}
              defaultValue="Key domain"
            />
          </Flex>
        </Grid>
      </Card>
    </>
  )
}
