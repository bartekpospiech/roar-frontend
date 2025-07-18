import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Alert } from './alert'

test('renders correctly and matches snapshot', async () => {
  const ALERT_TITLE = 'Title'
  const ALERT_TEST_ID = 'alert'

  const { asFragment } = render(<Alert title={ALERT_TITLE} data-testid={ALERT_TEST_ID} />)

  const element = screen.getByTestId(ALERT_TEST_ID)
  expect(element).toBeVisible()
  expect(screen.getByText(ALERT_TITLE)).toBeVisible()
  expect(asFragment()).toMatchSnapshot()
})

test('renders with title and description', async () => {
  const ALERT_TITLE = 'Title'
  const ALERT_DESCRIPTION = 'Description'
  const ALERT_TEST_ID = 'alert'

  render(<Alert title={ALERT_TITLE} description={ALERT_DESCRIPTION} data-testid={ALERT_TEST_ID} />)

  const element = screen.getByTestId(ALERT_TEST_ID)
  expect(element).toBeVisible()
  expect(screen.getByText(ALERT_TITLE)).toBeVisible()
  expect(screen.getByText(ALERT_DESCRIPTION)).toBeVisible()
})

test('renders with title and icon', async () => {
  const ALERT_TITLE = 'Title'
  const ALERT_ICON = <span data-testid="alert-icon">Icon</span>
  const ALERT_TEST_ID = 'alert'

  render(<Alert title={ALERT_TITLE} icon={ALERT_ICON} data-testid={ALERT_TEST_ID} />)

  const element = screen.getByTestId(ALERT_TEST_ID)
  expect(element).toBeVisible()
  expect(screen.getByText(ALERT_TITLE)).toBeVisible()
  expect(screen.getByTestId('alert-icon')).toBeVisible()
})
