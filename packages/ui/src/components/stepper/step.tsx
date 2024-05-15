import { BoxProps, useBreakpointValue } from '@chakra-ui/react'

import { Divider } from '../divider/divider'
import { Stack } from '../stack/stack'
import { Text } from '../text/text'

import { StepCircle } from './step-circle'

type StepProps = {
  title: string
  optional: boolean
  isCompleted: boolean
  isActive: boolean
  isLastStep: boolean
  isFirstStep: boolean
  translationNamespace?: string
} & BoxProps

export const Step = ({
  isActive,
  isCompleted,
  isFirstStep,
  isLastStep,
  title,
  optional,
  ...stackProps
}: StepProps): JSX.Element => {
  const isMobile = useBreakpointValue({ base: true, md: false })

  const orientation = useBreakpointValue<'horizontal' | 'vertical'>({
    base: 'vertical',
    md: 'horizontal',
  })

  return (
    <Stack spacing={4} direction={{ base: 'row', md: 'column' }} flex="1" {...stackProps}>
      <Stack spacing={2} align="center" direction={{ base: 'column', md: 'row' }}>
        <Divider
          display={isMobile ? 'none' : 'initial'}
          orientation={orientation}
          borderWidth={2}
          borderRightRadius={8}
          opacity={1}
          borderColor={isFirstStep ? 'transparent' : isCompleted || isActive ? 'brand.800' : 'inherit'}
        />
        <StepCircle isActive={isActive} isCompleted={isCompleted} />
        <Divider
          orientation={orientation}
          borderWidth={2}
          borderLeftRadius={8}
          opacity={1}
          borderColor={isCompleted ? 'brand.800' : isLastStep ? 'transparent' : 'inherit'}
        />
      </Stack>
      <Stack spacing={0} pb={isMobile && !isLastStep ? '8' : '0'} align={{ base: 'start', md: 'center' }}>
        <Text fontWeight="medium">{title}</Text>
        {optional && (
          <Text color="blackAlpha.600" fontSize="sm">
            Optional
          </Text>
        )}
      </Stack>
    </Stack>
  )
}
