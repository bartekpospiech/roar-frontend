import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Form } from './form'

test('renders correctly and matches snapshot', async () => {
  const TEXT_CONTENT = 'Text'
  const { asFragment } = render(<Form>{TEXT_CONTENT}</Form>)

  const form = screen.getByText(TEXT_CONTENT)
  expect(form).toBeVisible()

  expect(asFragment()).toMatchSnapshot()
})
