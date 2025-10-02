import { BatteryStatus0Icon, BatteryStatus2Icon, BatteryStatus3Icon, BatteryStatus4Icon } from '@roar/icons'

export const BATTERY_ICON_MAP: {
  [key: string]: React.JSX.Element
} = {
  CRITICAL: <BatteryStatus0Icon mr={4} w="6" h="6" data-testid="battery-critical" />,
  LOW: <BatteryStatus2Icon mr={4} w="6" h="6" data-testid="battery-low" />,
  NORMAL: <BatteryStatus3Icon mr={4} w="6" h="6" data-testid="battery-normal" />,
  EXCELLENT: <BatteryStatus4Icon mr={4} w="6" h="6" data-testid="battery-excellent" />,
}
