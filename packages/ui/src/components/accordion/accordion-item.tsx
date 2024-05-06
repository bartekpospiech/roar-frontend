import {
  AccordionButton,
  AccordionIcon,
  AccordionPanel,
  AccordionItem as ChakraAccordionItem,
  AccordionItemProps as ChakraAccordionItemProps,
} from '@chakra-ui/react'
import { ReactNode } from 'react'

import { Box } from '../box/box'
import { Heading } from '../heading/heading'
import { Text } from '../text/text'

type AccordionItemProps = {
  children: ReactNode
  title: string
  isTitleReplaced?: boolean
  titleForReplace?: string
} & ChakraAccordionItemProps

export const AccordionItem = ({
  title,
  titleForReplace = '',
  isTitleReplaced,
  children,
}: AccordionItemProps): JSX.Element => {
  return (
    <ChakraAccordionItem _last={{ borderBottom: '0' }}>
      {({ isExpanded }) => (
        <>
          <Heading as="h2" color="primary.default">
            <AccordionButton>
              <Box flex="1" textAlign="left">
                <Text fontWeight="bold" color="primary.default">
                  {isTitleReplaced ? (isExpanded ? titleForReplace : title) : title}
                </Text>
              </Box>
              <AccordionIcon />
            </AccordionButton>
          </Heading>
          <AccordionPanel>{children}</AccordionPanel>
        </>
      )}
    </ChakraAccordionItem>
  )
}
