import { useTranslation } from '@roar/locales'
import { Button, Flex, PinInput, useToast } from '@roar/ui'

type PinInputFormProps = {
  value: string
  setValue: (value: string) => void
}

export const PinInputForm = ({ value, setValue }: PinInputFormProps): JSX.Element => {
  const { t } = useTranslation()
  const toast = useToast()
  return (
    <Flex direction="column" gap={10}>
      <PinInput
        id="pin-input"
        label={t('forms.enter_key_pin')}
        variant="outline"
        fields={6}
        type="alphanumeric"
        value={value}
        onChange={setValue}
      />
      <Button
        variant="solid"
        size="md"
        w="100%"
        type="submit"
        isDisabled={value.length !== 6}
        onClick={() =>
          toast({
            title: 'Account created.',
            description: t('forms.enter_key_pin'),
            status: 'success',
          })
        }
      >
        {t('continue')}
      </Button>
    </Flex>
  )
}
