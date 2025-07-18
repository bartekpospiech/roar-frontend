import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

import { render, screen, waitFor } from '@/test-utils'

import { Pagination } from './pagination'

test('renders correctly and matches snapshot', () => {
  const CURRENT_PAGE = 1
  const PAGE_SIZE = 10
  const TOTAL_ROWS = 56
  const SIBLING_COUNT = 1
  const LIMIT = '10'
  const SELECT_ROW_TEXT = 'Rows per page: '

  const onPageChange = vi.fn()
  const setLimit = vi.fn()

  const { asFragment } = render(
    <Pagination
      page={CURRENT_PAGE}
      pageSize={PAGE_SIZE}
      count={TOTAL_ROWS}
      onPageChange={onPageChange}
      siblingCount={SIBLING_COUNT}
      limit={LIMIT}
      setLimit={setLimit}
      selectRowText={SELECT_ROW_TEXT}
    />
  )

  expect(asFragment()).toMatchSnapshot()
})

test('`page` sets the current page button to active', () => {
  const CURRENT_PAGE = 2

  render(<Pagination page={CURRENT_PAGE} pageSize={10} count={56} onPageChange={() => {}} />)

  const button = screen.getByLabelText(`page ${CURRENT_PAGE}`)

  expect(button).toHaveAttribute('data-selected')
})

test('correct page text is displayed', () => {
  const CURRENT_PAGE = 2
  const PAGE_SIZE = 20
  const COUNT = 56

  render(<Pagination page={CURRENT_PAGE} pageSize={PAGE_SIZE} count={COUNT} onPageChange={() => {}} />)

  const expectedPageText = `${(CURRENT_PAGE - 1) * PAGE_SIZE + 1} - ${CURRENT_PAGE * PAGE_SIZE} of ${COUNT}`

  const pageText = screen.getByTestId('pagination-page-text')

  expect(pageText).toHaveTextContent(expectedPageText)
})

test('correct select rows per page is displayed', async () => {
  const LIMIT = '20'
  const PAGE_SIZE = 20
  const SELECT_ROW_TEXT = 'Rows per page:'

  render(
    <Pagination
      page={1}
      pageSize={PAGE_SIZE}
      limit={LIMIT}
      count={60}
      onPageChange={() => {}}
      selectRowText={SELECT_ROW_TEXT}
    />
  )

  await waitFor(() => {
    expect(screen.getByText(SELECT_ROW_TEXT)).toBeVisible()
    expect(screen.getByText(LIMIT)).toBeVisible()
  })
})
test('calls onPageChange when clicking next page button', async () => {
  const handlePageChange = vi.fn()
  const user = userEvent.setup()

  render(<Pagination page={1} pageSize={10} count={100} onPageChange={handlePageChange} />)

  await user.click(screen.getByLabelText('Next Page'))

  expect(handlePageChange).toHaveBeenCalledWith({
    page: 2,
    pageSize: 10,
  })
})

test('calls onPageChange when clicking previous page button', async () => {
  const handlePageChange = vi.fn()
  const user = userEvent.setup()

  render(<Pagination page={2} pageSize={10} count={100} onPageChange={handlePageChange} />)

  await user.click(screen.getByLabelText('Previous Page'))

  expect(handlePageChange).toHaveBeenCalledWith({
    page: 1,
    pageSize: 10,
  })
})

test('calls onPageChange when clicking first page button', async () => {
  const handlePageChange = vi.fn()
  const user = userEvent.setup()

  render(<Pagination page={5} pageSize={10} count={100} onPageChange={handlePageChange} />)

  await user.click(screen.getByLabelText('First Page'))

  expect(handlePageChange).toHaveBeenCalledWith({
    page: 1,
    pageSize: 10,
  })
})

test('calls onPageChange when clicking last page button', async () => {
  const handlePageChange = vi.fn()
  const user = userEvent.setup()

  render(<Pagination page={1} pageSize={10} count={100} onPageChange={handlePageChange} />)

  await user.click(screen.getByLabelText('Last Page'))

  expect(handlePageChange).toHaveBeenCalledWith({
    page: 10,
    pageSize: 10,
  })
})

test('calls setLimit when changing rows per page', async () => {
  const handleSetLimit = vi.fn()
  const user = userEvent.setup()

  render(<Pagination page={1} pageSize={10} count={100} limit="10" setLimit={handleSetLimit} onPageChange={() => {}} />)

  // Open the limit menu
  const limitButton = screen.getByRole('button', { name: '10' })
  await user.click(limitButton)

  // Select a new limit option
  await waitFor(() => {
    expect(screen.getByText('30')).toBeInTheDocument()
  })

  await user.click(screen.getByText('30'))

  expect(handleSetLimit).toHaveBeenCalledWith('30')
})

test('displays custom selectRowText when provided', () => {
  render(<Pagination page={1} pageSize={10} count={100} selectRowText="Items per page:" onPageChange={() => {}} />)

  expect(screen.getByText('Items per page:')).toBeInTheDocument()
})

test('first page button is disabled on first page', () => {
  render(<Pagination page={1} pageSize={10} count={100} onPageChange={() => {}} />)

  const firstPageButton = screen.getByLabelText('First Page')
  expect(firstPageButton).toBeDisabled()
})

test('previous page button is disabled on first page', () => {
  render(<Pagination page={1} pageSize={10} count={100} onPageChange={() => {}} />)

  const prevButton = screen.getByLabelText('Previous Page')
  expect(prevButton).toBeDisabled()
})

test('next page button is disabled on last page', () => {
  render(<Pagination page={10} pageSize={10} count={100} onPageChange={() => {}} />)

  const nextButton = screen.getByLabelText('Next Page')
  expect(nextButton).toBeDisabled()
})

test('last page button is disabled on last page', () => {
  render(<Pagination page={10} pageSize={10} count={100} onPageChange={() => {}} />)

  const lastPageButton = screen.getByLabelText('Last Page')
  expect(lastPageButton).toBeDisabled()
})
