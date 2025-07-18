import { expect, test } from 'vitest'

import { render } from '@/test-utils'

import { Portal } from './portal'

const PORTAL_CONTENT = 'Portalled Content'

const createPortalContainer = () => {
  const container = document.createElement('div')
  document.body.appendChild(container)
  return container
}

test('does not render children when disabled is true', () => {
  const container = createPortalContainer()

  render(
    <Portal disabled={true} container={{ current: container }}>
      <div>{PORTAL_CONTENT}</div>
    </Portal>
  )

  expect(container).not.toHaveTextContent(PORTAL_CONTENT)
})

test('renders children into container when disabled is false', () => {
  const container = createPortalContainer()

  render(
    <Portal disabled={false} container={{ current: container }}>
      <div>{PORTAL_CONTENT}</div>
    </Portal>
  )

  expect(container).toHaveTextContent(PORTAL_CONTENT)
})

test('renders correctly and matches snapshot', () => {
  const container = createPortalContainer()

  const { asFragment } = render(
    <Portal disabled={false} container={{ current: container }}>
      <div>{PORTAL_CONTENT}</div>
    </Portal>
  )

  expect(asFragment()).toMatchSnapshot()
})
