import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Text } from './text'

const TEXT_CONTENT = 'This is a description'

test('renders with correct content', () => {
  render(
    <Text fontSize="md" mt={2} textAlign="center" color="blackAlpha.600">
      {TEXT_CONTENT}
    </Text>
  )

  expect(screen.getByText(TEXT_CONTENT)).toBeVisible()
})

test('matches snapshot', () => {
  const { asFragment } = render(
    <Text fontSize="xl" mt={4} textAlign="center" fontWeight="bold">
      {TEXT_CONTENT}
    </Text>
  )

  expect(asFragment()).toMatchSnapshot()
})
