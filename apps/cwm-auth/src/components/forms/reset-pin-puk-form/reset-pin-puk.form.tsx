'use client'

import {
  Button,
  Flex,
  Heading,
  Modal,
  PinInput,
  Stack,
  Text,
  useBoolean,
  useControllableState,
  useDisclosure,
} from '@roar/ui'

import { ResetPinPukFormInputs, ResetPinPukFormLabels, ResetPinPukFormValidationSchema } from './reset-pin-puk.schema'

export const ResetPinPukForm = () => {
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

  const isInputDirty = (input: ResetPinPukFormInputs) => Object.values(formData[input]).some(value => value !== '')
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
  return (
    <>
      <Button variant="ghost" size="sm" w={36} mt={-1} onClick={onOpen} data-testid="reset-pin-puk.button">
        Forgot your key-pin?
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={onCloseModal}
        saveDisabled={false}
        isCentered
        save="Save"
        cancel="Cancel"
        onSaveHandle={handleFormSubmit}
        size={isSubmitting ? 'lg' : '3xl'}
        loading={isSubmitting}
      >
        {isSubmitting ? (
          <Flex direction="column" gap={2} py={4}>
            <Heading size="md">Change C-key PIN</Heading>
            <Text color="blackAlpha.700">Confirm programming of key with CLIQ Connect</Text>
          </Flex>
        ) : (
          <Flex direction="column">
            <Heading size="md" mb={4}>
              Reset C-key PIN
            </Heading>
            <Text>Use your PUK-code to reset your PIN. Contact your system administrator for more help.</Text>
            <Stack spacing={4} my={6}>
              <PinInput
                type="alphanumeric"
                fields={12}
                id={ResetPinPukFormInputs.PUK}
                label={ResetPinPukFormLabels.PUK}
                value={formData[ResetPinPukFormInputs.PUK]}
                touched={
                  isInputDirty(ResetPinPukFormInputs.PUK) &&
                  formData[ResetPinPukFormInputs.PUK].length === 12 &&
                  Boolean(formErrors[ResetPinPukFormInputs.PUK])
                }
                error={formErrors[ResetPinPukFormInputs.PUK]}
                onChange={value => setFormData({ ...formData, [ResetPinPukFormInputs.PUK]: value })}
                testId="reset-pin-puk.PUK"
              />
              <PinInput
                type="alphanumeric"
                fields={6}
                id={ResetPinPukFormInputs.NEW_PIN}
                label={ResetPinPukFormLabels.NEW_PIN}
                value={formData[ResetPinPukFormInputs.NEW_PIN]}
                touched={
                  isInputDirty(ResetPinPukFormInputs.NEW_PIN) &&
                  formData[ResetPinPukFormInputs.NEW_PIN].length === 6 &&
                  Boolean(formErrors[ResetPinPukFormInputs.NEW_PIN])
                }
                error={formErrors[ResetPinPukFormInputs.NEW_PIN]}
                onChange={value => setFormData({ ...formData, [ResetPinPukFormInputs.NEW_PIN]: value })}
                autoFocus={false}
                testId="reset-pin-puk.NEW_PIN"
              />
              <PinInput
                type="alphanumeric"
                fields={6}
                id={ResetPinPukFormInputs.NEW_PIN_CONFIRMATION}
                label={ResetPinPukFormLabels.NEW_PIN_CONFIRMATION}
                value={formData[ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]}
                error={formErrors[ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]}
                touched={
                  isInputDirty(ResetPinPukFormInputs.NEW_PIN_CONFIRMATION) &&
                  Boolean(formErrors[ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]) &&
                  Boolean(
                    formData[ResetPinPukFormInputs.NEW_PIN_CONFIRMATION] === formData[ResetPinPukFormInputs.NEW_PIN]
                  )
                }
                onChange={value => setFormData({ ...formData, [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]: value })}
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
