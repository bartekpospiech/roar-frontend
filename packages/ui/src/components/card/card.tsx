import { chakra } from '@chakra-ui/react'
import { ReactNode } from 'react'

import { Stack } from '../stack/stack'

type CardProps = {
  children: ReactNode
  height?: number | string
  top?: number
  padding?: number
  isStepper?: boolean
  isFirst?: boolean
}

export const Card = ({ children, height = 480, top = 10, padding = 10 }: CardProps): React.JSX.Element => {
  return (
    <Stack direction="row" gap={4}>
      <chakra.div bg="white" borderRadius="2xl" shadow="sm" mt={top} p={padding} h={height} w="100%">
        {children}
      </chakra.div>
    </Stack>
  )
}
