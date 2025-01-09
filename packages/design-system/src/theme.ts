import { theme as baseTheme, extendTheme, type ThemeConfig } from '@chakra-ui/react'

import { breakpoints } from './breakpoints'
import { colors } from './colors'
import {
  Accordion,
  Alert,
  Button,
  Checkbox,
  Divider,
  Drawer,
  Input,
  Menu,
  MenuLink,
  Modal,
  PinInput,
  Popover,
  Radio,
  Select,
  Switch,
  Table,
  Tabs,
  Tag,
  Tooltip,
} from './components'
import { semantic_tokens } from './semantic-tokens'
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
    blackAlpha: colors.blackAlpha,
    black: colors.black,
    red: colors.red,
    white: colors.white,
    yellow: colors.yellow,
    green: colors.green,
  },
  sizes,
  semanticTokens: semantic_tokens,
  components: {
    Accordion,
    Alert,
    Button,
    Checkbox,
    Divider,
    Drawer,
    Radio,
    Input,
    Menu,
    MenuLink,
    Modal,
    PinInput,
    Popover,
    Select,
    Table,
    Switch,
    Tabs,
    Tag,
    Tooltip,
  },
})
