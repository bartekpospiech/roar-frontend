import { ColumnDef } from '@tanstack/react-table'
import { userEvent } from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

import { renderWithRouter, screen, waitFor } from '@/test-utils'

import { Table } from './table'

const data = [
  {
    uuid: '2e975e86-9a5d-4d6b-99cb-405cb41d02dc',
    firstName: 'tanner',
    lastName: 'linsley',
    age: 24,
  },
  {
    uuid: 'cdb64c85-169c-4dfe-99fd-4fbe9cfac130',
    firstName: 'tandy',
    lastName: 'miller',
    age: 40,
  },
  {
    uuid: '24c6fbf3-8868-460b-8a8e-8764150eda1d',
    firstName: 'joe',
    lastName: 'dirte',
    age: 45,
  },
]

type Person = {
  uuid: string
  firstName: string
  lastName: string
  age: number
}

const columns: ColumnDef<Person>[] = [
  {
    id: 'firstName',
    header: 'First name',
    accessorKey: 'firstName',
  },
  {
    id: 'lastName',
    header: 'Last name',
    accessorKey: 'lastName',
  },
  {
    id: 'age',
    header: 'Age',
    accessorKey: 'age',
  },
]

const navigateMock = vi.fn()

vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual('@tanstack/react-router')

  return {
    ...actual,
    useNavigate: () => navigateMock,
  }
})

test('renders correctly and matches snapshot', () => {
  const { asFragment } = renderWithRouter(
    <Table data={data} columns={columns} defaultSortBy="firstName" page={1} pageSize={10} count={data.length} />
  )

  expect(screen.getByTestId('table')).toBeVisible()
  expect(asFragment()).toMatchSnapshot()
})

test('renders `data` correctly', () => {
  renderWithRouter(
    <Table data={data} columns={columns} defaultSortBy="firstName" page={1} pageSize={10} count={data.length} />
  )

  data.forEach(row => {
    expect(screen.getByText(row.age)).toBeVisible()
    expect(screen.getByText(row.firstName)).toBeVisible()
    expect(screen.getByText(row.lastName)).toBeVisible()
  })
})

test('when `isNavigate` is true clicking on the row calls navigate()', async () => {
  const user = userEvent.setup()

  renderWithRouter(
    <Table
      isNavigate={true}
      data={data}
      columns={columns}
      defaultSortBy="firstName"
      page={1}
      pageSize={10}
      count={data.length}
    />
  )

  const row = screen.getByTestId('row-2e975e86-9a5d-4d6b-99cb-405cb41d02dc')

  await user.click(row)

  expect(navigateMock).toHaveBeenCalled()
})

test('with `isCustomize` set to false, customize button should not be visible', () => {
  renderWithRouter(
    <Table
      data={data}
      columns={columns}
      defaultSortBy="firstName"
      page={1}
      pageSize={10}
      count={data.length}
      isCustomize={false}
    />
  )

  expect(screen.queryByTestId('table-customize-button')).not.toBeInTheDocument()
})

test('when `isCustomize` is not set, customize button is visible by default', () => {
  renderWithRouter(
    <Table data={data} columns={columns} defaultSortBy="firstName" page={1} pageSize={10} count={data.length} />
  )

  expect(screen.getByTestId('table-customize-button')).toBeVisible()
})

test('`customizeString` sets the text of customize button', () => {
  const CUSTOMIZE_STRING = 'Customize my table'

  renderWithRouter(
    <Table
      data={data}
      columns={columns}
      defaultSortBy="firstName"
      page={1}
      pageSize={10}
      count={data.length}
      customizeString={CUSTOMIZE_STRING}
    />
  )

  expect(screen.getByTestId('table-customize-button')).toHaveTextContent(CUSTOMIZE_STRING)
})

test('with `isLoading` set to true only loading indicator is visible', async () => {
  renderWithRouter(
    <Table
      data={data}
      columns={columns}
      defaultSortBy="firstName"
      page={1}
      pageSize={10}
      count={data.length}
      isLoading
    />
  )

  await waitFor(() => {
    expect(screen.queryByTestId('table')).not.toBeInTheDocument()
    expect(screen.getByTestId('table-loading')).toBeVisible()
  })
})
