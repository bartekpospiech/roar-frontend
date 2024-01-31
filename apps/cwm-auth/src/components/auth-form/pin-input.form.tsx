import { Button, Flex, Form, PinInput } from '@roar/ui'

type PinInputFormProps = {
  value: string
  setValue: (value: string) => void
}

export const PinInputForm = ({ value, setValue }: PinInputFormProps): JSX.Element => {
  return (
    <Form>
      <Flex direction="column" gap={10}>
        <PinInput
          id="pin-input"
          label="Enter key-pin to login with C-key"
          variant="outline"
          fields={6}
          type="alphanumeric"
          value={value}
          onChange={setValue}
        />
        <Button variant="solid" size="md" w="100%" type="submit" isDisabled={value.length !== 6}>
          Continue
        </Button>
      </Flex>
    </Form>
  )
}
