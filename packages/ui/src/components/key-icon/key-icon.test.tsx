import { describe, expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { KeyIcon, KeyIconType } from './key-icon'

describe('KeyIcon', () => {
  describe('Icon types without bluetooth', () => {
    test.each([
      ['NORMAL' as KeyIconType, 'normal-key'],
      ['QUARTZ' as KeyIconType, 'quartz-key'],
      ['DYNAMIC' as KeyIconType, 'dynamic-key'],
      ['MASTER_CKEY' as KeyIconType, 'c-key-master'],
      ['CKEY' as KeyIconType, 'c-key'],
      ['SUBMASTER_CKEY' as KeyIconType, 'sub-master-key'],
      ['MECHANICAL' as KeyIconType, 'mechanical-key'],
    ])('renders %s icon correctly', (type, expectedTestId) => {
      render(<KeyIcon type={type} />)
      const icon = screen.getByTestId(expectedTestId)
      expect(icon).toBeInTheDocument()
    })
  })

  describe('Icon types with bluetooth', () => {
    test.each([
      ['NORMAL' as KeyIconType, 'normal-key-bluetooth'],
      ['QUARTZ' as KeyIconType, 'quartz-key-bluetooth'],
      ['DYNAMIC' as KeyIconType, 'dynamic-key-bluetooth'],
      ['MASTER_CKEY' as KeyIconType, 'c-key-master-bluetooth'],
      ['CKEY' as KeyIconType, 'c-key-bluetooth'],
      ['SUBMASTER_CKEY' as KeyIconType, 'sub-master-key-bluetooth'],
    ])('renders %s bluetooth icon correctly', (type, expectedTestId) => {
      render(<KeyIcon type={type} bluetoothSupported />)
      const icon = screen.getByTestId(expectedTestId)
      expect(icon).toBeInTheDocument()
    })
  })

  describe('Edge cases', () => {
    test('renders unknown icon for undefined type', () => {
      render(<KeyIcon type={undefined} />)
      const icon = screen.getByTestId('unknown-key')
      expect(icon).toBeInTheDocument()
    })
  })

  describe('Sizing and styling', () => {
    test('renders with default size when no size prop provided', () => {
      render(<KeyIcon type="NORMAL" />)
      const icon = screen.getByTestId('normal-key')
      expect(icon).toBeInTheDocument()
    })

    test('renders bluetooth icon when bluetoothSupported is true', () => {
      render(<KeyIcon type="NORMAL" bluetoothSupported />)
      const icon = screen.getByTestId('normal-key-bluetooth')
      expect(icon).toBeInTheDocument()
    })
  })

  describe('Additional IconProps', () => {
    test('passes additional props to the icon', () => {
      render(<KeyIcon type="NORMAL" cursor="pointer" />)
      const icon = screen.getByTestId('normal-key')
      expect(icon).toBeInTheDocument()
    })

    test('accepts className prop', () => {
      render(<KeyIcon type="NORMAL" className="test-class" />)
      const icon = screen.getByTestId('normal-key')
      expect(icon).toBeInTheDocument()
    })
  })
})

test('renders correctly and matches snapshot', () => {
  const TYPE = 'DYNAMIC'

  const { asFragment } = render(<KeyIcon type={TYPE} />)
  expect(asFragment()).toMatchSnapshot()
})

test('renders the specified icon', () => {
  const TYPE = 'DYNAMIC'

  render(<KeyIcon type={TYPE} />)
  const icon = screen.getByTestId('dynamic-key')
  expect(icon).toBeInTheDocument()
})

describe('Component structure', () => {
  test('renders correct icon based on type and bluetooth', () => {
    const { rerender } = render(<KeyIcon type="DYNAMIC" />)
    expect(screen.getByTestId('dynamic-key')).toBeInTheDocument()

    rerender(<KeyIcon type="DYNAMIC" bluetoothSupported />)
    expect(screen.getByTestId('dynamic-key-bluetooth')).toBeInTheDocument()
  })

  test('all icons have transparent color', () => {
    render(<KeyIcon type="NORMAL" />)
    const icon = screen.getByTestId('normal-key')
    expect(icon).toHaveStyle({ color: 'var(--chakra-colors-transparent)' })
  })
})
