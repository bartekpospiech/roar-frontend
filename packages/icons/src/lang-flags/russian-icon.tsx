import { Icon, IconProps } from '@roar/ui'

export const RussianIcon = (props: IconProps) => (
  <Icon w={6} h={6} {...props}>
    <svg fill="none" viewBox="0 0 32 32" strokeWidth="1">
      <path d="M16 32C24.826 32 31.9829 24.8536 32 16.0316V16L16 14L0 16C0 24.8366 7.16344 32 16 32Z" fill="#D80027" />
      <path d="M32 15.9684V16H0C0 7.16344 7.16344 0 16 0C24.826 0 31.9829 7.14638 32 15.9684Z" fill="#EEEEEE" />
      <path
        d="M0 15.3491C0.166568 11.1864 1.9235 7.43295 4.67979 4.67981L16 16L4.6798 27.3202C1.92351 24.5671 0.166568 20.8137 0 16.651V15.3491Z"
        fill="#0052B4"
      />
    </svg>
  </Icon>
)
