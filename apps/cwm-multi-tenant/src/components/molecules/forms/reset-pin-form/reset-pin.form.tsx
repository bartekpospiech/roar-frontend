import { useTranslation } from '@roar/locales'
import { Flex, Heading, Modal, PinInput, Stack, Text, useBoolean, useControllableState, useDisclosure } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import { useEffect } from 'react'

import { ResetPinFormInputs, ResetPinFormLabels, ResetPinFormValidationSchema } from './reset-pin.schema'

export const ResetPinForm = (): JSX.Element => {
  const { t } = useTranslation()
  const [isSubmitting, setIsSubmitting] = useBoolean()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [elementFocused, setElementFocused] = useControllableState({
    defaultValue: ResetPinFormInputs.PIN,
  })
  const [formData, setFormData] = useControllableState({
    defaultValue: {
      [ResetPinFormInputs.PIN]: '',
      [ResetPinFormInputs.NEW_PIN]: '',
      [ResetPinFormInputs.NEW_PIN_CONFIRMATION]: '',
    },
  })
  const [formErrors, setFormErrors] = useControllableState({
    defaultValue: {
      [ResetPinFormInputs.PIN]: '',
      [ResetPinFormInputs.NEW_PIN]: '',
      [ResetPinFormInputs.NEW_PIN_CONFIRMATION]: '',
    },
  })

  const isInputDirty = (input: ResetPinFormInputs) => Object.values(formData[input]).some(value => value !== '')
  const isFormValid = () =>
    Object.values(formData).every(value => value.length === 6) && Object.values(formErrors).every(value => value === '')
  const setDefaultFormInputs = () => {
    setFormData({
      [ResetPinFormInputs.PIN]: '',
      [ResetPinFormInputs.NEW_PIN]: '',
      [ResetPinFormInputs.NEW_PIN_CONFIRMATION]: '',
    })
  }
  const setDefaultFormErrors = () => {
    setFormErrors({
      [ResetPinFormInputs.PIN]: '',
      [ResetPinFormInputs.NEW_PIN]: '',
      [ResetPinFormInputs.NEW_PIN_CONFIRMATION]: '',
    })
  }

  const onCloseModal = () => {
    setDefaultFormInputs()
    setDefaultFormErrors()
    setIsSubmitting.off()
    onClose()
  }

  const validateForm = async () => {
    const result = await ResetPinFormValidationSchema.safeParseAsync(formData)

    if (!result.success) {
      const formatted = result.error.format()
      setFormErrors({
        ...formErrors,
        [ResetPinFormInputs.PIN as string]: formatted[ResetPinFormInputs.PIN]?._errors[0],
        [ResetPinFormInputs.NEW_PIN as string]: formatted[ResetPinFormInputs.NEW_PIN]?._errors[0],
        [ResetPinFormInputs.NEW_PIN_CONFIRMATION as string]:
          formatted[ResetPinFormInputs.NEW_PIN_CONFIRMATION]?._errors[0],
      })
    }

    if (result.success) {
      setDefaultFormErrors()
    }
  }

  const handleFormSubmit = async () => {
    const result = await ResetPinFormValidationSchema.safeParseAsync(formData)

    if (!result.success) {
      const formatted = result.error.format()
      setFormErrors({
        ...formErrors,
        [ResetPinFormInputs.PIN as string]: formatted[ResetPinFormInputs.PIN]?._errors[0],
        [ResetPinFormInputs.NEW_PIN as string]: formatted[ResetPinFormInputs.NEW_PIN]?._errors[0],
        [ResetPinFormInputs.NEW_PIN_CONFIRMATION as string]:
          formatted[ResetPinFormInputs.NEW_PIN_CONFIRMATION]?._errors[0],
      })
    }

    if (result.success) {
      setIsSubmitting.on()
    }
  }

  useEffect(() => {
    validateForm()
  }, [formData])

  return (
    <>
      <Button variant="ghost" color="black" fontWeight="400" onClick={onOpen} data-testid="reset-pin.button">
        {t('forms.change_pin')}
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={onCloseModal}
        saveDisabled={!isFormValid()}
        isCentered
        save={t('save')}
        cancel={t('cancel')}
        onSaveHandle={handleFormSubmit}
        size="md"
        loading={isSubmitting}
      >
        {isSubmitting ? (
          <Flex direction="column" gap={2} py={4}>
            <Heading size="md">{t('forms.change_ckey_pin')}</Heading>
            <Text color="blackAlpha.700">{t('forms.reset_ckey_confirm')}</Text>
          </Flex>
        ) : (
          <Flex direction="column">
            <Heading size="md" mb={4}>
              {t('forms.reset_ckey_pin')}
            </Heading>
            <Stack spacing={10} my={6}>
              <PinInput
                type="alphanumeric"
                fields={6}
                id={ResetPinFormInputs.PIN}
                label={t(ResetPinFormLabels.PIN)}
                value={formData[ResetPinFormInputs.PIN]}
                error={t(formErrors[ResetPinFormInputs.PIN])}
                isInvalid={
                  (elementFocused === ResetPinFormInputs.NEW_PIN ||
                    elementFocused === ResetPinFormInputs.NEW_PIN_CONFIRMATION) &&
                  isInputDirty(ResetPinFormInputs.PIN) &&
                  Boolean(formErrors[ResetPinFormInputs.PIN])
                }
                onChange={value => setFormData({ ...formData, [ResetPinFormInputs.PIN]: value })}
                onFocus={() => setElementFocused(ResetPinFormInputs.PIN)}
                testId="reset-pin.PIN"
              />
              <PinInput
                type="alphanumeric"
                fields={6}
                id={ResetPinFormInputs.NEW_PIN}
                label={t(ResetPinFormLabels.NEW_PIN)}
                value={formData[ResetPinFormInputs.NEW_PIN]}
                error={t(formErrors[ResetPinFormInputs.NEW_PIN])}
                isInvalid={
                  (elementFocused === ResetPinFormInputs.PIN ||
                    elementFocused === ResetPinFormInputs.NEW_PIN_CONFIRMATION) &&
                  isInputDirty(ResetPinFormInputs.NEW_PIN) &&
                  Boolean(formErrors[ResetPinFormInputs.NEW_PIN])
                }
                onChange={value => setFormData({ ...formData, [ResetPinFormInputs.NEW_PIN]: value })}
                onFocus={() => setElementFocused(ResetPinFormInputs.NEW_PIN)}
                autoFocus={false}
                testId="reset-pin.NEW_PIN"
              />
              <PinInput
                type="alphanumeric"
                fields={6}
                id={ResetPinFormInputs.NEW_PIN_CONFIRMATION}
                label={t(ResetPinFormLabels.NEW_PIN_CONFIRMATION)}
                value={formData[ResetPinFormInputs.NEW_PIN_CONFIRMATION]}
                error={t(formErrors[ResetPinFormInputs.NEW_PIN_CONFIRMATION])}
                isInvalid={
                  isInputDirty(ResetPinFormInputs.NEW_PIN_CONFIRMATION) &&
                  Boolean(formErrors[ResetPinFormInputs.NEW_PIN_CONFIRMATION])
                }
                onChange={value => setFormData({ ...formData, [ResetPinFormInputs.NEW_PIN_CONFIRMATION]: value })}
                onFocus={() => setElementFocused(ResetPinFormInputs.NEW_PIN_CONFIRMATION)}
                autoFocus={false}
                testId="reset-pin.NEW_PIN_CONFIRMATION"
              />
            </Stack>
          </Flex>
        )}
      </Modal>
    </>
  )
}
