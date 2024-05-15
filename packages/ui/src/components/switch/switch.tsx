import { Switch as ChakraSwitch, SwitchProps as ChakraSwitchProps, Flex, FormLabel } from '@chakra-ui/react'

import { FormControl } from '../form/form-control'

type SwitchProps = {
  id: string
  label?: string
  isChecked?: boolean
  isReadOnly?: boolean
  isDisabled?: boolean
} & ChakraSwitchProps

export const Switch = ({
  id,
  label,
  isChecked,
  isReadOnly,
  isDisabled,
  ...ChakraSwitchProps
}: SwitchProps): JSX.Element => (
  <FormControl>
    <Flex justifyContent="flex-start" alignItems="center">
      {label && (
        <FormLabel htmlFor={id} mb={0}>
          {label}
        </FormLabel>
      )}
      <ChakraSwitch
        id={id}
        isChecked={isChecked}
        isReadOnly={isReadOnly}
        isDisabled={isDisabled}
        {...ChakraSwitchProps}
      />
    </Flex>
  </FormControl>
)
