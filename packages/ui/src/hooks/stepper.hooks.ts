'use client'

import { Dispatch, SetStateAction, useCallback, useMemo } from 'react'
import { RecoilState, useRecoilState } from 'recoil'

type StepHelpers = {
  goToNextStep: () => void
  goToPrevStep: () => void
  reset: () => void
  canGoToNextStep: boolean
  canGoToPrevStep: boolean
  setStep: Dispatch<SetStateAction<number>>
}

type UseStepProps = {
  stepState: RecoilState<number>
  maxStep: number
}

export const useStep = ({ stepState, maxStep }: UseStepProps): [number, StepHelpers] => {
  const [currentStep, setCurrentStep] = useRecoilState(stepState)
  const canGoToNextStep = useMemo(() => currentStep !== maxStep, [currentStep, maxStep])
  const canGoToPrevStep = useMemo(() => currentStep !== 1, [currentStep])

  const setStep = useCallback(
    (step: unknown) => {
      const newStep = step instanceof Function ? step(currentStep) : step
      if (newStep >= 0 && newStep <= maxStep) {
        setCurrentStep(newStep)
        return
      }
      throw new Error('Step not valid')
    },
    [maxStep, currentStep, setCurrentStep]
  )

  const goToNextStep = useCallback(() => {
    if (canGoToNextStep) {
      setCurrentStep(step => step + 1)
    }
  }, [canGoToNextStep, setCurrentStep])

  const goToPrevStep = useCallback(() => {
    if (canGoToPrevStep) {
      setCurrentStep(step => step - 1)
    }
  }, [canGoToPrevStep, setCurrentStep])

  const reset = useCallback(() => {
    setCurrentStep(1)
  }, [setCurrentStep])

  return [
    currentStep,
    {
      goToNextStep,
      goToPrevStep,
      canGoToNextStep,
      canGoToPrevStep,
      setStep,
      reset,
    },
  ]
}
