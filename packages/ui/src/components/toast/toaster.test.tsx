import { expect, test } from 'vitest'

import { act, render, screen } from '@/test-utils'

import { Toaster, toaster } from './toaster'

test('matches snapshot', () => {
  const { asFragment } = render(<Toaster />)

  expect(asFragment()).toMatchSnapshot()
})

test('calling toaster.create() displays toast with correct description', async () => {
  const DESCRIPTION = 'This is a toast'

  render(<Toaster />)

  await screen.findByTestId('chakra-toaster')

  await act(async () => {
    toaster.create({
      description: DESCRIPTION,
      type: 'success',
    })
  })

  expect(await screen.findByText(DESCRIPTION)).toBeVisible()
})
