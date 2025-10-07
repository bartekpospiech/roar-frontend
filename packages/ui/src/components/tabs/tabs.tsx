import { Tabs as ChakraTabs, TabsRootProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

import { Tooltip } from '../tooltip/tooltip'

type TabsProps = {
  children: ReactNode[]
  tabs: {
    title: string
    id: number | string
    totalItemsAmount?: number
    disabled?: boolean
    tooltipText?: string
  }[]
} & TabsRootProps

export const Tabs = ({ tabs, children, ...props }: TabsProps) => {
  return (
    <ChakraTabs.Root {...props}>
      <ChakraTabs.List>
        {tabs.map((tab, index) => (
          <Tooltip key={tab.id} content={tab.tooltipText} disabled={!tab.disabled} positioning={{ placement: 'right' }}>
            <ChakraTabs.Trigger value={index.toString()} data-testid={'tabs-trigger-' + index} disabled={tab.disabled}>
              {tab.title}
              {tab.totalItemsAmount ?? ''}
            </ChakraTabs.Trigger>
          </Tooltip>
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
