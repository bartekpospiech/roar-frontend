import { Circle, SquareProps } from '@chakra-ui/react'

type RadioCircleProps = {
  isCompleted: boolean
  isActive: boolean
} & SquareProps

export const StepCircle = ({ isCompleted, isActive }: RadioCircleProps): JSX.Element => (
  <Circle
    size="8"
    bg={isActive ? 'white' : isCompleted ? 'brand.800' : 'blackAlpha.200'}
    borderWidth={isActive ? '3px' : '2px'}
    borderColor={isActive ? 'brand.800' : isCompleted ? 'brand.800' : 'blackAlpha.600'}
  />
)
