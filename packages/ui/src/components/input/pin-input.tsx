import {
  PinInput as ChakraPinInput,
  PinInputProps as CharkaPinInputProps,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  PinInputField,
  useBoolean,
} from '@chakra-ui/react'
import { ErrorAlertIcon, EyeClosedIcon, EyeIcon } from '@roar/icons'

import { IconButton } from '../button/icon-button'
import { Text } from '../text/text'

type PinInputProps = {
  gap?: number
  fields?: number
  id: string
  size?: 'lg' | 'md' | 'sm' | 'xs'
  autoFocus?: boolean
  manageFocus?: boolean
  label?: string
  opt?: boolean
  isLoading?: boolean
  labelMargin?: number
  error?: string
  isInvalid?: boolean
  testId?: string
  value?: CharkaPinInputProps['value']
  onChange?: CharkaPinInputProps['onChange']
  onComplete?: CharkaPinInputProps['onComplete']
  onFocus?: () => void
} & Omit<CharkaPinInputProps, 'children'>

export const PinInput = ({
  gap = 2,
  id,
  fields = 4,
  value,
  label,
  autoFocus = true,
  manageFocus = true,
  size = 'md',
  opt = true,
  labelMargin = 2,
  isInvalid,
  error,
  testId,
  onChange,
  onComplete,
  onFocus,
  ...ChakraPinInputProps
}: PinInputProps): JSX.Element => {
  const [mask, setMask] = useBoolean(true)

  return (
    <FormControl id={id} data-testid={testId} isInvalid={isInvalid}>
      {label ? (
        <FormLabel fontSize="sm" color="black" fontWeight="semibold" mb={labelMargin}>
          {label}
        </FormLabel>
      ) : null}
      <ChakraPinInput
        id={id}
        onChange={onChange}
        onComplete={onComplete}
        value={value}
        size={size}
        autoFocus={autoFocus}
        manageFocus={manageFocus}
        otp={opt}
        mask={mask}
        isInvalid={isInvalid}
        {...ChakraPinInputProps}
      >
        {[...Array(fields).keys()].map((_, index) => (
          <PinInputField
            onFocus={onFocus}
            key={index}
            mr={gap}
            zIndex={1}
            sx={{
              '::-ms-reveal': {
                display: 'none',
              },
            }}
          />
        ))}
      </ChakraPinInput>
      <IconButton
        icon={mask ? <EyeClosedIcon /> : <EyeIcon mb={1} />}
        onClick={setMask.toggle}
        variant="ghost"
        size="xs"
        aria-label="Unmask pin input"
        ml={-6}
        zIndex={0}
      />
      {isInvalid && (
        <FormErrorMessage
          bgColor="red.100"
          py={1}
          px={2}
          border="solid 1px"
          borderColor="red.200"
          borderRadius="sm"
          w="max-content"
          position="absolute"
        >
          <Flex align="center" w="100%" gap={2}>
            <ErrorAlertIcon /> <Text color="red.700">{error}</Text>
          </Flex>
        </FormErrorMessage>
      )}
    </FormControl>
  )
}
