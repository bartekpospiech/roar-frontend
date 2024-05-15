import { RecoilState } from 'recoil'

import { useStep } from '../../hooks/stepper.hooks'
import { Box } from '../box/box'
import { Container } from '../container/container'
import { Stack } from '../stack/stack'

import { Step } from './step'

type StepperProps = {
  stepState: RecoilState<number>
  width?: 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | 'full'
  steps: {
    title: string
    optional: boolean
    id: number
  }[]
  translationNamespace?: string
}

export const Stepper = ({ steps, width = '4xl', stepState, translationNamespace }: StepperProps): JSX.Element => {
  const [currentStep, { setStep }] = useStep({ stepState, maxStep: steps.length })

  return (
    <Box bg="bg-surface">
      <Container pt={{ base: '4', md: '6' }} pb={{ base: '4', md: 4 }} spacing={6} maxW={width}>
        <Stack spacing={0} direction={{ base: 'column', md: 'row' }}>
          {steps.map(step => (
            <Step
              key={step.id}
              cursor="pointer"
              onClick={() => setStep(step.id)}
              title={step.title}
              optional={step.optional}
              isActive={currentStep === step.id}
              isCompleted={currentStep > step.id}
              isFirstStep={step.id === 1}
              isLastStep={steps.length === step.id}
              translationNamespace={translationNamespace}
            />
          ))}
        </Stack>
      </Container>
    </Box>
  )
}
