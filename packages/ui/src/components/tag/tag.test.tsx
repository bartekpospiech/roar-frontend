import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Tag } from './tag'

test('renders correctly and matches snapshot', () => {
  const { asFragment } = render(<Tag>Tag 1</Tag>)

  expect(asFragment()).toMatchSnapshot()
})

test('label is displayed correctly', () => {
  const TAG_LABEL = 'Tag label'

  render(<Tag>{TAG_LABEL}</Tag>)

  expect(screen.getByText(TAG_LABEL)).toBeVisible()
})
