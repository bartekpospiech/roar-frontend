import { createSystem, defaultConfig, defineConfig, defineTokens } from '@chakra-ui/react'
import { breakpoints } from './breakpoints'
import { colors } from './colors'
import {
  accordionRecipe,
  alertSlotRecipe,
  buttonRecipe,
  checkboxRecipe,
  separatorRecipe,
  drawerRecipe,
  inputRecipe,
  menuRecipe,
  menuLinkRecipe,
  dialogRecipe,
  pinInputRecipe,
  popoverRecipe,
  radioGroupSlotRecipe,
  switchRecipe,
  tableRecipe,
  tabsRecipe,
  tagRecipe,
  tooltipRecipe,
  toastRecipe,
  breadcrumbRecipe,
  radiomarkRecipe,
} from './components/index.js'
import { semanticTokens } from './semantic-tokens'
import { sizes } from './sizes'
import { typography } from './typography'

const config = defineConfig({
  theme: {
    tokens: defineTokens({
      colors,
      sizes,
      ...typography,
    }),
    semanticTokens,
    breakpoints,
    recipes: {
      button: buttonRecipe,
      separator: separatorRecipe,
      input: inputRecipe,
      menuLink: menuLinkRecipe,
      radiomark: radiomarkRecipe,
    },
    slotRecipes: {
      accordion: accordionRecipe,
      alert: alertSlotRecipe,
      drawer: drawerRecipe,
      checkbox: checkboxRecipe,
      radioGroup: radioGroupSlotRecipe,
      menu: menuRecipe,
      dialog: dialogRecipe,
      popover: popoverRecipe,
      table: tableRecipe,
      switch: switchRecipe,
      tabs: tabsRecipe,
      tag: tagRecipe,
      tooltip: tooltipRecipe,
      toast: toastRecipe,
      pinInput: pinInputRecipe,
      breadcrumb: breadcrumbRecipe,
    },
  },
})

export const system = createSystem(defaultConfig, config, { disableLayers: true })
