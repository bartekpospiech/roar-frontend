import { loginInit } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Button, Flex, PinInput } from '@roar/ui'
import { useNavigate } from 'react-router-dom'

type PinInputFormProps = {
  value: string
  setValue: (value: string) => void
}

export const PinInputForm = ({ value, setValue }: PinInputFormProps): JSX.Element => {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const onLogin = () => {
    loginInit({ pin: value })
      .then(() => {
        navigate('/dashboard')
      })
      .catch(() => {
        setValue('')
      })
  }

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
      <Button variant="solid" size="md" w="100%" type="submit" isDisabled={value.length !== 6} onClick={onLogin}>
        {t('continue')}
      </Button>
    </Flex>
  )
}
