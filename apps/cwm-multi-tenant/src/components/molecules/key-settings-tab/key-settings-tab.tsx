import { useTranslation } from '@roar/locales'
import { Card, Divider, Flex, useBreakpointValue, useControllableState } from '@roar/ui'
import { useRecoilState } from 'recoil'

import { RevalidationInterval, TimeReach, ValiditySettings } from '@/components'
import { systemSettingsStore, SystemSettingsStoreProps } from '@/store'

export const KeySettingsTab = (): JSX.Element => {
  const [keySettings, setKeySettings] = useRecoilState<SystemSettingsStoreProps>(systemSettingsStore)
  const { t } = useTranslation('settings')
  const orientation = useBreakpointValue<'horizontal' | 'vertical'>(
    { base: 'horizontal', lg: 'vertical' },
    { ssr: false }
  )
  const [handOutRevalidation, setHandOutRevalidation] = useControllableState({
    defaultValue: false,
    onChange: value => {
      setKeySettings(prev => ({ ...prev, handOutRevalidation: value }))
    },
    value: keySettings.handOutRevalidation,
  })
  const [pinValidation, setPinValidation] = useControllableState({
    defaultValue: false,
    onChange: value => {
      setKeySettings(prev => ({ ...prev, pinValidation: value }))
    },
    value: keySettings.pinValidation,
  })
  const [revalidationInterval, setRevalidationInterval] = useControllableState({
    defaultValue: {
      minutes: 0,
      hours: 0,
      days: 0,
    },
    onChange: value => {
      setKeySettings(prev => ({ ...prev, revalidationInterval: value }))
    },
    value: keySettings.revalidationInterval,
  })
  const [pinValidationInterval, setPinValidationInterval] = useControllableState({
    defaultValue: {
      minutes: 0,
      hours: 0,
      days: 0,
    },
    onChange: value => {
      setKeySettings(prev => ({ ...prev, pinValidationInterval: value }))
    },
    value: keySettings.pinValidationInterval,
  })
  const [validity, setValidity] = useControllableState({
    defaultValue: 'always',
    onChange: value => {
      setKeySettings(prev => ({ ...prev, validity: value }))
    },
    value: keySettings.validity,
  })
  const [timeUntilHandIn, setTimeUntilHandIn] = useControllableState({
    defaultValue: 0,
    onChange: value => {
      setKeySettings(prev => ({ ...prev, timeUntilHandIn: value }))
    },
    value: keySettings.timeUntilHandIn,
  })
  const [validityTime, setValidityTime] = useControllableState({
    defaultValue: 0,
    onChange: value => {
      setKeySettings(prev => ({ ...prev, validityTime: value }))
    },
    value: keySettings.validityTime,
  })

  return (
    <Card isStepper={false} height="auto">
      <Flex h="full" direction={{ base: 'column', lg: 'row' }}>
        <Flex direction="column" gap={2}>
          <TimeReach
            title={t('system_settings.time_until_hand_in')}
            value={timeUntilHandIn > 730 ? 730 : timeUntilHandIn}
            onChange={e => setTimeUntilHandIn(Number(e.target.value))}
            description={t('system_settings.zero_time')}
          />
          <TimeReach
            title={t('system_settings.validity_time')}
            value={validityTime > 730 ? 730 : validityTime}
            onChange={e => setValidityTime(Number(e.target.value))}
            description={t('system_settings.zero_time')}
          />
          <ValiditySettings value={validity} onChange={setValidity} />
        </Flex>
        <Divider
          orientation={orientation}
          variant="solid"
          w={orientation === 'vertical' ? 1 : 'full'}
          mx={orientation === 'vertical' ? 12 : 0}
          my={orientation === 'horizontal' ? 12 : 0}
        />
        <Flex direction="column">
          <RevalidationInterval
            title={t('system_settings.enable_revalidation')}
            checked={handOutRevalidation}
            onChecked={() => setHandOutRevalidation(!handOutRevalidation)}
            isDisabled={!handOutRevalidation}
            onDaysChange={e => setRevalidationInterval({ ...revalidationInterval, days: Number(e.target.value) })}
            onHoursChange={e => setRevalidationInterval({ ...revalidationInterval, hours: Number(e.target.value) })}
            onMinutesChange={e => setRevalidationInterval({ ...revalidationInterval, minutes: Number(e.target.value) })}
            value={revalidationInterval}
          />
          <RevalidationInterval
            title={t('system_settings.enable_pin_validation')}
            checked={pinValidation}
            onChecked={() => setPinValidation(!pinValidation)}
            isDisabled={!pinValidation}
            onDaysChange={e => setPinValidationInterval({ ...pinValidationInterval, days: Number(e.target.value) })}
            onHoursChange={e => setPinValidationInterval({ ...pinValidationInterval, hours: Number(e.target.value) })}
            onMinutesChange={e =>
              setPinValidationInterval({ ...pinValidationInterval, minutes: Number(e.target.value) })
            }
            value={pinValidationInterval}
          />
        </Flex>
      </Flex>
    </Card>
  )
}
