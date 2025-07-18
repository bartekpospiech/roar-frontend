import { expect, test, vi } from 'vitest'

import { render, screen } from '@/test-utils'

import { Image } from './image'

test('renders correctly and matches snapshot', () => {
  const { asFragment } = render(<Image src="/test-image.jpg" alt="Test image" />)
  expect(asFragment()).toMatchSnapshot()
})

test('renders image with correct src and alt attributes', () => {
  render(<Image src="/test-image.jpg" alt="Test image" />)
  const image = screen.getByRole('img', { name: 'Test image' })
  expect(image).toHaveAttribute('src', '/test-image.jpg')
  expect(image).toHaveAttribute('alt', 'Test image')
})

test('handles onLoad callback', async () => {
  const handleLoad = vi.fn()
  render(<Image src="/test-image.jpg" alt="Test image" onLoad={handleLoad} />)

  const image = screen.getByRole('img', { name: 'Test image' })
  image.dispatchEvent(new Event('load'))

  expect(handleLoad).toHaveBeenCalledTimes(1)
})

test('renders with fit and position styles', () => {
  render(<Image src="/test-image.jpg" alt="Styled image" objectFit="cover" objectPosition="center" />)
  const image = screen.getByRole('img', { name: 'Styled image' })
  expect(image).toHaveStyle({
    objectFit: 'cover',
    objectPosition: 'center',
  })
})
test('renders with custom width and height', () => {
  render(<Image src="/test-image.jpg" alt="Sized image" width="200px" height="100px" />)
  const image = screen.getByRole('img', { name: 'Sized image' })
  expect(image).toHaveStyle({
    width: '200px',
    height: '100px',
  })
})

test('renders with default width and height', () => {
  render(<Image src="/test-image.jpg" alt="Default sized image" w="100%" />)
  const image = screen.getByRole('img', { name: 'Default sized image' })
  expect(image).toHaveStyle({
    width: '100%',
  })
})

test('renders with custom className', () => {
  render(<Image src="/test-image.jpg" alt="Classed image" className="custom-class" />)
  const image = screen.getByRole('img', { name: 'Classed image' })
  expect(image).toHaveClass('custom-class')
})

test('renders with custom styles', () => {
  render(<Image src="/test-image.jpg" alt="Styled image" style={{ borderRadius: '8px' }} />)
  const image = screen.getByRole('img', { name: 'Styled image' })
  expect(image).toHaveStyle({
    borderRadius: '8px',
  })
})

test('renders with custom data-testid', () => {
  render(<Image src="/test-image.jpg" alt="Test image" data-testid="custom-image" />)
  const image = screen.getByTestId('custom-image')
  expect(image).toBeInTheDocument()
  expect(image).toHaveAttribute('src', '/test-image.jpg')
  expect(image).toHaveAttribute('alt', 'Test image')
})

test('renders with custom loading prop', () => {
  render(<Image src="/test-image.jpg" alt="Lazy loaded image" loading="lazy" />)
  const image = screen.getByRole('img', { name: 'Lazy loaded image' })
  expect(image).toHaveAttribute('loading', 'lazy')
})
