import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Spinner } from './spinner'

test('spinner is visible', () => {
  render(<Spinner />)
  expect(screen.getByTestId('spinner')).toBeVisible()
})

test('matches snapshot', () => {
  const { asFragment } = render(<Spinner />)
  expect(asFragment()).toMatchSnapshot()
})
