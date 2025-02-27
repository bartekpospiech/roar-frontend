import {
  BreadcrumbItem,
  Breadcrumb as ChakraBreadcrumb,
  BreadcrumbProps as ChakraBreadcrumbProps,
} from '@chakra-ui/react'
import { ChevronRightIcon } from '@roar/icons'
import { Link } from 'react-router-dom'

type BreadcrumbProps = {
  separator?: React.ReactNode | string
  paths: string[]
  dashboardText?: string
} & ChakraBreadcrumbProps

export const Breadcrumb = ({
  dashboardText = 'Dashboard',
  paths,
  separator = <ChevronRightIcon w={4} h={4} />,
}: BreadcrumbProps): JSX.Element => (
  <ChakraBreadcrumb spacing={2} my={2} separator={separator} fontSize={'xs'} color="blackAlpha.600">
    <BreadcrumbItem>
      <Link to="/dashboard">{dashboardText}</Link>
    </BreadcrumbItem>
    {paths.map((path, index) => (
      <BreadcrumbItem key={path}>
        <Link to={`/${paths.slice(0, index + 1).join('/')}`}>
          {path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ')}
        </Link>
      </BreadcrumbItem>
    ))}
  </ChakraBreadcrumb>
)
