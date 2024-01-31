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

import { ResetPinFormInputs, ResetPinFormLabels, ResetPinFormValidationSchema } from './reset-pin.schema'

export const ResetPinForm = () => {
  const [isSubmitting, setIsSubmitting] = useBoolean()
  const { isOpen, onOpen, onClose } = useDisclosure()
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

  const isInputDirty = (input: ResetPinFormInputs) =>
    Object.values(formData[input]).some(value => value !== '' && value.length !== 6)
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

  return (
    <>
      <Button variant="unstyled" color="black" fontWeight="400" onClick={onOpen} data-testid="reset-pin.button">
        Change PIN
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={onCloseModal}
        saveDisabled={false}
        isCentered
        save="Save"
        cancel="Cancel"
        onSaveHandle={handleFormSubmit}
        size="md"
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
            <Stack spacing={4} my={6}>
              <PinInput
                type="alphanumeric"
                fields={6}
                id={ResetPinFormInputs.PIN}
                label={ResetPinFormLabels.PIN}
                value={formData[ResetPinFormInputs.PIN]}
                touched={
                  isInputDirty(ResetPinFormInputs.PIN) &&
                  formData[ResetPinFormInputs.PIN].length === 6 &&
                  Boolean(formErrors[ResetPinFormInputs.PIN])
                }
                error={formErrors[ResetPinFormInputs.PIN]}
                onChange={value => setFormData({ ...formData, [ResetPinFormInputs.PIN]: value })}
                testId="reset-pin.PIN"
              />
              <PinInput
                type="alphanumeric"
                fields={6}
                id={ResetPinFormInputs.NEW_PIN}
                label={ResetPinFormLabels.NEW_PIN}
                value={formData[ResetPinFormInputs.NEW_PIN]}
                touched={
                  isInputDirty(ResetPinFormInputs.NEW_PIN) &&
                  Boolean(formData[ResetPinFormInputs.PIN] !== formData[ResetPinFormInputs.NEW_PIN]) &&
                  Boolean(formErrors[ResetPinFormInputs.NEW_PIN])
                }
                error={formErrors[ResetPinFormInputs.NEW_PIN]}
                onChange={value => setFormData({ ...formData, [ResetPinFormInputs.NEW_PIN]: value })}
                autoFocus={false}
                testId="reset-pin.NEW_PIN"
              />
              <PinInput
                type="alphanumeric"
                fields={6}
                id={ResetPinFormInputs.NEW_PIN_CONFIRMATION}
                label={ResetPinFormLabels.NEW_PIN_CONFIRMATION}
                value={formData[ResetPinFormInputs.NEW_PIN_CONFIRMATION]}
                error={formErrors[ResetPinFormInputs.NEW_PIN_CONFIRMATION]}
                touched={
                  isInputDirty(ResetPinFormInputs.NEW_PIN_CONFIRMATION) &&
                  Boolean(formErrors[ResetPinFormInputs.NEW_PIN_CONFIRMATION]) &&
                  Boolean(formData[ResetPinFormInputs.NEW_PIN_CONFIRMATION] === formData[ResetPinFormInputs.NEW_PIN])
                }
                onChange={value => setFormData({ ...formData, [ResetPinFormInputs.NEW_PIN_CONFIRMATION]: value })}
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
