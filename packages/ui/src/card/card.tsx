'use client'

import { ReactNode, useDeferredValue } from 'react'
import { chakra, useMediaQuery } from '@chakra-ui/react'

import { Stack } from '../stack/stack'
import { VerticalStepper } from '../vertical-stepper/vertical-stepper'

type CardProps = {
  children: ReactNode
  height?: number | string
  top?: number
  padding?: number
  isStepper?: boolean
  isFirst?: boolean
}

export const Card = ({
  children,
  isStepper = true,
  isFirst = false,
  height = 480,
  top = 10,
  padding = 10,
}: CardProps) => {
  const [isLargeDesktop] = useMediaQuery('(min-width: 1440px)')
  const isStepperVisible = useDeferredValue(isLargeDesktop && isStepper)
  return (
    <Stack direction="row" spacing={4}>
      {isStepperVisible && <VerticalStepper isFirst={isFirst} top={top} padding={padding} />}
      <chakra.div
        bg="white"
        border="1px solid"
        borderColor="blackAlpha.400"
        borderRadius="2xl"
        shadow="sm"
        mt={top}
        p={padding}
        h={height}
        w="100%"
      >
        {children}
      </chakra.div>
    </Stack>
  )
}
