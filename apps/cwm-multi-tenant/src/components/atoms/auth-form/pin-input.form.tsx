import { useTranslation } from '@roar/locales'
import { Flex, PinInput } from '@roar/ui'
import { Button } from '@roar/ui-v2'

import { useLogin } from '@/hooks'

type PinInputFormProps = {
  value: string
  setValue: (value: string) => void
}

export const PinInputForm = ({ value, setValue }: PinInputFormProps): JSX.Element => {
  const { t } = useTranslation()
  const { handleSubmit, loading } = useLogin()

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
        disabled={value.length !== 6}
        loading={loading}
        onClick={() => handleSubmit(value)}
      >
        {t('continue')}
      </Button>
    </Flex>
  )
}
