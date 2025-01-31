import { Tag as ChakraTag, TagProps as ChakraTagProps, TagCloseButton, TagLabel, Text } from '@chakra-ui/react'

type TagProps = {
  isClosable?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'subtle' | 'solid' | 'outline' | 'gray' | 'warning' | 'danger' | 'error' | 'success'
  label?: string
  name?: string
  onClose?: () => void
} & ChakraTagProps

export const Tag = ({ isClosable, size, variant, label, name, onClose, ...ChakraTagProps }: TagProps): JSX.Element => (
  <ChakraTag size={size} variant={variant} name={name} {...ChakraTagProps}>
    <TagLabel>
      <Text>{label}</Text>
    </TagLabel>
    {isClosable && <TagCloseButton onClick={onClose} />}
  </ChakraTag>
)
