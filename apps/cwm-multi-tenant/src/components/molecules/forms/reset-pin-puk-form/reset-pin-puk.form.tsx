import { useTranslation } from '@roar/locales'
import { Flex, Heading, Modal, PinInput, Stack, Text, useBoolean, useControllableState, useDisclosure } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import { useEffect } from 'react'

import { ResetPinPukFormInputs, ResetPinPukFormLabels, ResetPinPukFormValidationSchema } from './reset-pin-puk.schema'

export const ResetPinPukForm = (): JSX.Element => {
  const { t } = useTranslation()
  const [isSubmitting, setIsSubmitting] = useBoolean()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [formData, setFormData] = useControllableState({
    defaultValue: {
      [ResetPinPukFormInputs.PUK]: '',
      [ResetPinPukFormInputs.NEW_PIN]: '',
      [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]: '',
    },
  })
  const [formErrors, setFormErrors] = useControllableState({
    defaultValue: {
      [ResetPinPukFormInputs.PUK]: '',
      [ResetPinPukFormInputs.NEW_PIN]: '',
      [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]: '',
    },
  })
  const [elementFocused, setElementFocused] = useControllableState({
    defaultValue: ResetPinPukFormInputs.PUK,
  })
  const isInputDirty = (input: ResetPinPukFormInputs) => Object.values(formData[input]).some(value => value !== '')
  const isFormValid = () =>
    Object.values(formErrors).every(value => value === '') &&
    Object.values(formData).every(value => value.length > 5) &&
    Object.values(formData[ResetPinPukFormInputs.PUK]).length === 12
  const setDefaultFormInputs = () => {
    setFormData({
      [ResetPinPukFormInputs.PUK]: '',
      [ResetPinPukFormInputs.NEW_PIN]: '',
      [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]: '',
    })
  }
  const setDefaultFormErrors = () => {
    setFormErrors({
      [ResetPinPukFormInputs.PUK]: '',
      [ResetPinPukFormInputs.NEW_PIN]: '',
      [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]: '',
    })
  }

  const onCloseModal = () => {
    setDefaultFormInputs()
    setDefaultFormErrors()
    setIsSubmitting.off()
    onClose()
  }

  const validateForm = async () => {
    const result = await ResetPinPukFormValidationSchema.safeParseAsync(formData)

    if (!result.success) {
      const formatted = result.error.format()
      setFormErrors({
        ...formErrors,
        [ResetPinPukFormInputs.PUK as string]: formatted[ResetPinPukFormInputs.PUK]?._errors[0],
        [ResetPinPukFormInputs.NEW_PIN as string]: formatted[ResetPinPukFormInputs.NEW_PIN]?._errors[0],
        [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION as string]:
          formatted[ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]?._errors[0],
      })
    }

    if (result.success) {
      setDefaultFormErrors()
    }
  }

  const handleFormSubmit = async () => {
    const result = await ResetPinPukFormValidationSchema.safeParseAsync(formData)

    if (!result.success) {
      const formatted = result.error.format()
      setFormErrors({
        ...formErrors,
        [ResetPinPukFormInputs.PUK as string]: formatted[ResetPinPukFormInputs.PUK]?._errors,
        [ResetPinPukFormInputs.NEW_PIN as string]: formatted[ResetPinPukFormInputs.NEW_PIN]?._errors,
        [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION as string]:
          formatted[ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]?._errors,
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
      <Button
        variant="ghost"
        fontWeight="400"
        color="{colors.brand.600}"
        justifyContent="start"
        size="sm"
        w={36}
        mt={-1}
        onClick={onOpen}
        data-testid="reset-pin-puk.button"
      >
        {t('forgot_your_pin')}
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={onCloseModal}
        saveDisabled={!isFormValid()}
        isCentered
        save={t('save')}
        cancel={t('cancel')}
        onSaveHandle={handleFormSubmit}
        size={isSubmitting ? 'lg' : '3xl'}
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
            <Text>{t('forms.use_puk_code_to_reset')}</Text>
            <Stack spacing={10} my={6}>
              <PinInput
                type="alphanumeric"
                fields={12}
                id={ResetPinPukFormInputs.PUK}
                label={ResetPinPukFormLabels.PUK}
                value={formData[ResetPinPukFormInputs.PUK]}
                isInvalid={
                  (elementFocused === ResetPinPukFormInputs.NEW_PIN ||
                    elementFocused === ResetPinPukFormInputs.NEW_PIN_CONFIRMATION) &&
                  Boolean(formErrors[ResetPinPukFormInputs.PUK]) &&
                  isInputDirty(ResetPinPukFormInputs.PUK)
                }
                error={t(formErrors[ResetPinPukFormInputs.PUK])}
                onChange={value => setFormData({ ...formData, [ResetPinPukFormInputs.PUK]: value })}
                onFocus={() => setElementFocused(ResetPinPukFormInputs.PUK)}
                testId="reset-pin-puk.PUK"
              />
              <PinInput
                type="alphanumeric"
                fields={6}
                id={ResetPinPukFormInputs.NEW_PIN}
                label={t(ResetPinPukFormLabels.NEW_PIN)}
                value={formData[ResetPinPukFormInputs.NEW_PIN]}
                isInvalid={
                  (elementFocused === ResetPinPukFormInputs.PUK ||
                    elementFocused === ResetPinPukFormInputs.NEW_PIN_CONFIRMATION) &&
                  Boolean(formErrors[ResetPinPukFormInputs.NEW_PIN]) &&
                  isInputDirty(ResetPinPukFormInputs.NEW_PIN)
                }
                error={t(formErrors[ResetPinPukFormInputs.NEW_PIN])}
                onChange={value => setFormData({ ...formData, [ResetPinPukFormInputs.NEW_PIN]: value })}
                onFocus={() => setElementFocused(ResetPinPukFormInputs.NEW_PIN)}
                autoFocus={false}
                testId="reset-pin-puk.NEW_PIN"
              />
              <PinInput
                type="alphanumeric"
                fields={6}
                id={ResetPinPukFormInputs.NEW_PIN_CONFIRMATION}
                label={t(ResetPinPukFormLabels.NEW_PIN_CONFIRMATION)}
                value={formData[ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]}
                error={t(formErrors[ResetPinPukFormInputs.NEW_PIN_CONFIRMATION])}
                isInvalid={
                  Boolean(formErrors[ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]) &&
                  isInputDirty(ResetPinPukFormInputs.NEW_PIN_CONFIRMATION)
                }
                onChange={value => setFormData({ ...formData, [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]: value })}
                onFocus={() => setElementFocused(ResetPinPukFormInputs.NEW_PIN_CONFIRMATION)}
                autoFocus={false}
                testId="reset-pin-puk.NEW_PIN_CONFIRMATION"
              />
            </Stack>
          </Flex>
        )}
      </Modal>
    </>
  )
}
