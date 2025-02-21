import {
  BreadcrumbItem,
  BreadcrumbLink,
  Breadcrumb as ChakraBreadcrumb,
  BreadcrumbProps as ChakraBreadcrumbProps,
} from '@chakra-ui/react'
import { ChevronRightIcon } from '@roar/icons'

type BreadcrumbProps = {
  separator?: React.ReactNode | string
  paths: string[]
  dashboardText?: string
  basePath?: string
} & ChakraBreadcrumbProps

export const Breadcrumb = ({
  dashboardText = 'Dashboard',
  paths,
  basePath = 'landlord',
  separator = <ChevronRightIcon w={4} h={4} />,
}: BreadcrumbProps): JSX.Element => (
  <ChakraBreadcrumb spacing={2} my={2} separator={separator} fontSize={'xs'} color="blackAlpha.600">
    <BreadcrumbItem>
      <BreadcrumbLink href="/dashboard">{dashboardText}</BreadcrumbLink>
    </BreadcrumbItem>
    {paths.map((path, index) => (
      <BreadcrumbItem key={path}>
        <BreadcrumbLink href={`/${basePath}/${paths.slice(0, index + 1).join('/')}`}>
          {path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ')}
        </BreadcrumbLink>
      </BreadcrumbItem>
    ))}
  </ChakraBreadcrumb>
)
