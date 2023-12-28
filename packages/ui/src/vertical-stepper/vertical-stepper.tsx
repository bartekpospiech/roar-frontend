import { CardCircle } from '@roar/icons'

import { Divider } from '../divider/divider'
import { Stack } from '../stack/stack'

export type VerticalStepperProps = {
  isFirst?: boolean
  top?: number
  padding?: number
}

export const VerticalStepper = ({
  isFirst,
  top = 10,
  padding = 10,
}: VerticalStepperProps) => (
  <Stack alignItems="center" spacing={0}>
    {!isFirst && (
      <Divider
        borderWidth={2}
        opacity={1}
        borderColor="blackAlpha.400"
        h={top + padding}
        minH={top + padding}
      />
    )}
    <CardCircle mt={isFirst ? 20 : 0} />
    <Divider borderWidth={2} opacity={1} borderColor="blackAlpha.400" />
  </Stack>
)
