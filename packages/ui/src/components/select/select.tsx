import { chakra, FormControl, FormErrorMessage, FormLabel, Input, useControllableState } from '@chakra-ui/react'
import { ChevronDownIcon, ChevronUpIcon } from '@roar/icons'
import { IconButton } from '@roar/ui-v2'
import { useCombobox } from 'downshift'

import { Flex } from '../flex/flex'
import { Text } from '../text/text'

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
}: SelectProps): JSX.Element => {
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
    <FormControl id={id} isRequired={isRequired} isInvalid={Boolean(error) && touched}>
      <FormLabel fontSize="sm" color="blackAlpha.800" {...getLabelProps()}>
        {label}
      </FormLabel>
      <Flex>
        <Input placeholder={placeholder} size="md" variant="outline" name={name} pr={10} {...getInputProps()} />
        <IconButton
          aria-label="toggle"
          size="md"
          ml={2}
          variant="ghost"
          _expanded={{ bg: 'transparent' }}
          position="absolute"
          right={1}
          zIndex={9}
          icon={isOpen ? <ChevronUpIcon fill="blackAlpha.600" /> : <ChevronDownIcon fill="blackAlpha.600" />}
          {...getToggleButtonProps()}
        />
      </Flex>
      <chakra.ul
        mt={2}
        borderRadius="lg"
        shadow="lg"
        overflowY="auto"
        position="absolute"
        w="full"
        maxH={48}
        zIndex={3}
        {...getMenuProps()}
      >
        {isOpen &&
          items.map((option, index) => (
            <chakra.li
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
        <FormErrorMessage pos="absolute" bottom={-6}>
          <Text color="red.600">{error}</Text>
        </FormErrorMessage>
      )}
    </FormControl>
  )
}
