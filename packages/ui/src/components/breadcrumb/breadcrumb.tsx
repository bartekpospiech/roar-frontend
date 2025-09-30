import { BreadcrumbRootProps, Breadcrumb as ChakraBreadcrumb } from '@chakra-ui/react'
import { ChevronRightIcon } from '@roar/icons'
import { Link } from 'react-router'

import { Flex } from '../flex/flex'

type BreadcrumbProps = {
  paths: string[]
  dashboardText?: string
  separator?: React.ReactNode | string
} & BreadcrumbRootProps

export const Breadcrumb = ({
  dashboardText = 'Dashboard',
  paths,
  separator = <ChevronRightIcon />,
}: BreadcrumbProps): React.JSX.Element => (
  <ChakraBreadcrumb.Root size="sm">
    <ChakraBreadcrumb.List>
      <ChakraBreadcrumb.Item>
        <ChakraBreadcrumb.Link asChild>
          <Link to="/dashboard">{dashboardText}</Link>
        </ChakraBreadcrumb.Link>
      </ChakraBreadcrumb.Item>
      {paths.map((path, index) => (
        <Flex key={path} align="center">
          <ChakraBreadcrumb.Separator asChild mx={2}>
            {separator}
          </ChakraBreadcrumb.Separator>
          <ChakraBreadcrumb.Item>
            <ChakraBreadcrumb.Link asChild>
              <Link to={`/${paths.slice(0, index + 1).join('/')}`}>
                {path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ')}
              </Link>
            </ChakraBreadcrumb.Link>
          </ChakraBreadcrumb.Item>
        </Flex>
      ))}
    </ChakraBreadcrumb.List>
  </ChakraBreadcrumb.Root>
)
