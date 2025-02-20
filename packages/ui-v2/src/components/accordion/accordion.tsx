import { Accordion } from '@chakra-ui-v3/react'
import { ChevronDownIcon } from '@roar/icons'
import { forwardRef } from 'react'

import { Stack } from '../stack/stack'

interface AccordionItemTriggerProps extends Accordion.ItemTriggerProps {
  indicatorPlacement?: 'start' | 'end'
}

export const AccordionItemTrigger = forwardRef<HTMLButtonElement, AccordionItemTriggerProps>(
  function AccordionItemTrigger(props, ref) {
    const { children, indicatorPlacement = 'end', ...rest } = props
    return (
      <Accordion.ItemTrigger {...rest} ref={ref}>
        {indicatorPlacement === 'start' && (
          <Accordion.ItemIndicator rotate={{ base: '-90deg', _open: '0deg' }}>
            <ChevronDownIcon fill="currentColor" />
          </Accordion.ItemIndicator>
        )}
        <Stack gap="4" flex="1" textAlign="start" width="full" align="center" direction="row">
          {children}
        </Stack>
        {indicatorPlacement === 'end' && (
          <Accordion.ItemIndicator>
            <ChevronDownIcon fill="currentColor" />
          </Accordion.ItemIndicator>
        )}
      </Accordion.ItemTrigger>
    )
  }
)

export const AccordionItemContent = forwardRef<HTMLDivElement, Accordion.ItemContentProps>(
  function AccordionItemContent(props, ref) {
    return (
      <Accordion.ItemContent>
        <Accordion.ItemBody {...props} ref={ref} />
      </Accordion.ItemContent>
    )
  }
)

export const AccordionRoot = Accordion.Root
export const AccordionItem = Accordion.Item
