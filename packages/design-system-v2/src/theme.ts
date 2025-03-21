import { createSystem, defaultConfig, defineConfig, defineTokens } from '@chakra-ui-v3/react'
import { breakpoints } from './breakpoints'
import { colors } from './colors'
import {
  accordionRecipe,
  alertRecipe,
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
  radioRecipe,
  selectRecipe,
  switchRecipe,
  tableRecipe,
  tabsRecipe,
  tagRecipe,
  tooltipRecipe,
  toastRecipe,
} from './components'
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
      pinInput: pinInputRecipe,
    },
    slotRecipes: {
      accordion: accordionRecipe,
      alert: alertRecipe,
      drawer: drawerRecipe,
      checkbox: checkboxRecipe,
      radio: radioRecipe,
      menu: menuRecipe,
      dialog: dialogRecipe,
      select: selectRecipe,
      popover: popoverRecipe,
      table: tableRecipe,
      switch: switchRecipe,
      tabs: tabsRecipe,
      tag: tagRecipe,
      tooltip: tooltipRecipe,
      toast: toastRecipe,
    },
  },
})

export const system = createSystem(defaultConfig, config, { disableLayers: true })
