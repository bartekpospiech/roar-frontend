import { theme as baseTheme, extendTheme, type ThemeConfig } from '@chakra-ui/react'

import { breakpoints } from './breakpoints'
import { colors } from './colors'
import {
  Accordion,
  Button,
  Checkbox,
  Input,
  Menu,
  Modal,
  PinInput,
  Radio,
  Select,
  Switch,
  Table,
  Tabs,
  Tag,
} from './components'
import { sizes } from './sizes'
import { typography } from './typography'

const config: ThemeConfig = {
  initialColorMode: 'light',
  useSystemColorMode: false,
}

export const theme = extendTheme({
  config,
  ...typography,
  breakpoints,
  colors: {
    ...baseTheme.colors,
    brand: colors.brand,
    current: colors.current,
    blackAlpha: colors.blackAlpha,
  },
  sizes,
  components: {
    Accordion,
    Button,
    Checkbox,
    Radio,
    Input,
    Menu,
    Modal,
    PinInput,
    Select,
    Table,
    Switch,
    Tabs,
    Tag,
  },
})
