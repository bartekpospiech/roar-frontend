/** @type { import('@storybook/react').Preview } */

import { theme } from '@roar/design-system'

const preview = {
  parameters: {
    chakra: { theme },
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
