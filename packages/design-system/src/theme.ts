import { extendTheme, theme as baseTheme, type ThemeConfig } from '@chakra-ui/react'

import { colors } from './colors'
import {
  Accordion,
  Button,
  Checkbox,
  Radio,
  Input,
  Menu,
  Modal,
  PinInput,
  Select,
  Switch,
  Tabs,
  Tag,
  Table,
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
