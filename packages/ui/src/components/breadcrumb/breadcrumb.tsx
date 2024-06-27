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
} & ChakraBreadcrumbProps

export const Breadcrumb = ({
  dashboardText = 'Dashboard',
  paths,
  separator = <ChevronRightIcon w={3} h={3} mb={1} />,
}: BreadcrumbProps): JSX.Element => (
  <ChakraBreadcrumb spacing={4} my={6} separator={separator} fontSize={'xs'} color="blackAlpha.600">
    <BreadcrumbItem>
      <BreadcrumbLink href="/">{dashboardText}</BreadcrumbLink>
    </BreadcrumbItem>
    {paths.map((path, index) => (
      <BreadcrumbItem key={path}>
        <BreadcrumbLink href={`/${paths.slice(0, index + 1).join('/')}`}>
          {path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ')}
        </BreadcrumbLink>
      </BreadcrumbItem>
    ))}
  </ChakraBreadcrumb>
)
