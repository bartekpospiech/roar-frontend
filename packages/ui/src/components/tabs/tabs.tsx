import { Tabs as ChakraTabs, TabsRootProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

type TabsProps = {
  children: ReactNode[]
  tabs: {
    title: string
    id: number | string
    totalItemsAmount?: number
  }[]
} & TabsRootProps

export const Tabs = ({ tabs, children, ...props }: TabsProps): React.JSX.Element => {
  return (
    <ChakraTabs.Root {...props}>
      <ChakraTabs.List>
        {tabs.map((tab, index) => (
          <ChakraTabs.Trigger key={tab.id} value={index.toString()} data-testid={'tabs-trigger-' + index}>
            {tab.title}
            {tab.totalItemsAmount ?? ''}
          </ChakraTabs.Trigger>
        ))}
      </ChakraTabs.List>
      {children.map((child, index) => (
        <ChakraTabs.Content key={tabs[index]?.id} value={index.toString()}>
          {child}
        </ChakraTabs.Content>
      ))}
    </ChakraTabs.Root>
  )
}
