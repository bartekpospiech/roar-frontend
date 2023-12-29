import { ReactNode } from 'react'
import { Tabs as ChakraTabs, TabList, TabPanels, Tab, TabPanel, TabsProps as ChakraTabsProps } from '@chakra-ui/react'

type TabsProps = {
  children: ReactNode[]
  size?: 'sm' | 'md' | 'lg'
  align?: 'center' | 'start' | 'end'
  direction?: 'rtl' | 'ltr'
  variant?: 'line' | 'enclosed' | 'enclosed-colored' | 'soft-rounded' | 'solid-rounded' | 'unstyled'
  translationNamespace?: string
  tabs: {
    title: string
    id: number | string
    totalItemsAmount?: number
  }[]
} & ChakraTabsProps

export const Tabs = ({ size, align, direction, children, variant, tabs, ...ChakraTabsProps }: TabsProps) => {
  return (
    <ChakraTabs size={size} direction={direction} align={align} variant={variant} {...ChakraTabsProps}>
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
