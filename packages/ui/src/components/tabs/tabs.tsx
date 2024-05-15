import { Tabs as ChakraTabs, TabsProps as ChakraTabsProps, Tab, TabList, TabPanel, TabPanels } from '@chakra-ui/react'
import { ReactNode } from 'react'

type TabsProps = {
  children: ReactNode[]
  size?: 'sm' | 'md' | 'lg'
  align?: 'center' | 'start' | 'end'
  direction?: 'rtl' | 'ltr'
  variant?: 'line' | 'enclosed' | 'enclosed-colored' | 'soft-rounded' | 'solid-rounded' | 'unstyled'
  maxW?: string
  translationNamespace?: string
  tabs: {
    title: string
    id: number | string
    totalItemsAmount?: number
  }[]
} & ChakraTabsProps

export const Tabs = ({
  size,
  align,
  direction,
  children,
  variant,
  tabs,
  maxW = 'full',
  ...ChakraTabsProps
}: TabsProps): JSX.Element => {
  return (
    <ChakraTabs size={size} direction={direction} align={align} variant={variant} maxW={maxW} {...ChakraTabsProps}>
      <TabList>
        {tabs.map(tab => (
          <Tab key={tab.id}>
            {tab.title}
            {tab.totalItemsAmount ?? ''}
          </Tab>
        ))}
      </TabList>
      <TabPanels>
        {children.map((child, index) => (
          <TabPanel key={tabs[index]?.id}>{child}</TabPanel>
        ))}
      </TabPanels>
    </ChakraTabs>
  )
}
