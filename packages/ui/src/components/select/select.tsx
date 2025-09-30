import { chakra, useControllableState } from '@chakra-ui/react'
import { ChevronDownIcon, ChevronUpIcon } from '@roar/icons'
import { useCombobox } from 'downshift'

import { IconButton } from '../button/icon-button'
import { FieldErrorText, FieldLabel, FieldRoot } from '../field/field'
import { Flex } from '../flex/flex'
import { Input } from '../input/input'
import { Text } from '../typography/text'

type SelectProps = {
  options: { label: string; value: string; id: string }[]
  label: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  id: string
  name: string
  isRequired?: boolean
  error?: string
  touched?: boolean
  placeholder?: string
  onChange: (value: { label: string; value: string; id: string } | null) => void
}

const getOptionsFilter = (inputValue: string) => (item: { label: string }) =>
  item.label.toLowerCase().includes(inputValue.toLowerCase())

export const Select = ({
  id,
  isRequired,
  name,
  options,
  placeholder,
  error,
  touched,
  onChange,
  label,
}: SelectProps): React.JSX.Element => {
  const [items, setItems] = useControllableState({
    defaultValue: options,
  })

  const { isOpen, getToggleButtonProps, getLabelProps, getMenuProps, getInputProps, highlightedIndex, getItemProps } =
    useCombobox({
      items,
      onInputValueChange({ inputValue }) {
        setItems(options.filter(getOptionsFilter(inputValue!)))
      },
      onSelectedItemChange({ selectedItem }) {
        selectedItem ? onChange(selectedItem) : onChange(null)
      },
      itemToString(item) {
        return item ? item.label : ''
      },
      scrollIntoView() {},
    })

  return (
    <FieldRoot
      id={id}
      required={isRequired}
      invalid={Boolean(error) && touched}
      position="relative"
      data-testid="select-root"
    >
      <FieldLabel fontSize="sm" color="blackAlpha.800" {...getLabelProps()} data-testid="select-label">
        {label}
      </FieldLabel>
      <Flex w="full">
        <Input
          placeholder={placeholder}
          size="md"
          variant="outline"
          name={name}
          pr={10}
          {...getInputProps()}
          data-testid="select-input"
        />
        <IconButton
          aria-label="toggle"
          size="md"
          ml={2}
          variant="ghost"
          _expanded={{ bg: 'transparent' }}
          position="absolute"
          right={1}
          zIndex={9}
          {...getToggleButtonProps()}
          icon={isOpen ? <ChevronUpIcon fill="blackAlpha.600" /> : <ChevronDownIcon fill="blackAlpha.600" />}
        />
      </Flex>
      <chakra.ul
        mt={2}
        borderRadius="lg"
        shadow="lg"
        overflowY="auto"
        position="absolute"
        top="100%"
        w="full"
        maxH={48}
        zIndex={3}
        {...getMenuProps()}
      >
        {isOpen &&
          items.map((option, index) => (
            <chakra.li
              data-testid="select-option"
              h={12}
              display="flex"
              alignItems="center"
              p={2}
              cursor="pointer"
              listStyleType="none"
              bg={highlightedIndex === index ? 'brand.100' : 'white'}
              key={option.id}
              {...getItemProps({ item: option, index })}
            >
              <Text fontSize="sm" color="blackAlpha.700">
                {option.label}
              </Text>
            </chakra.li>
          ))}
      </chakra.ul>

      {Boolean(error) && touched && (
        <FieldErrorText pos="absolute" bottom={-6}>
          <Text color="red.600">{error}</Text>
        </FieldErrorText>
      )}
    </FieldRoot>
  )
}
