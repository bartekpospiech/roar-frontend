import { BreadcrumbRootProps, Breadcrumb as ChakraBreadcrumb } from '@chakra-ui/react'
import { ChevronRightIcon } from '@roar/icons'
import { capitalizeFirstLetter } from '@roar/utils'
import { Link } from '@tanstack/react-router'

import { Flex } from '../flex/flex'

type BreadcrumbProps = {
  paths: { label: string; link: string | null }[]
  dashboardText?: string
  separator?: React.ReactNode | string
} & BreadcrumbRootProps

export const Breadcrumb = ({
  dashboardText = 'Dashboard',
  paths,
  separator = <ChevronRightIcon />,
}: BreadcrumbProps) => (
  <ChakraBreadcrumb.Root size="sm">
    <ChakraBreadcrumb.List>
      <ChakraBreadcrumb.Item>
        <ChakraBreadcrumb.Link asChild>
          <Link to="/dashboard">{dashboardText}</Link>
        </ChakraBreadcrumb.Link>
      </ChakraBreadcrumb.Item>
      {paths.map((path, index) => (
        <Flex key={index} align="center">
          <ChakraBreadcrumb.Separator asChild mx={2}>
            {separator}
          </ChakraBreadcrumb.Separator>
          <ChakraBreadcrumb.Item>
            <ChakraBreadcrumb.Link asChild>
              {path.link ? (
                <Link to={`/${path.link}`}>{capitalizeFirstLetter(path.label)}</Link>
              ) : (
                <span>{capitalizeFirstLetter(path.label)}</span>
              )}
            </ChakraBreadcrumb.Link>
          </ChakraBreadcrumb.Item>
        </Flex>
      ))}
    </ChakraBreadcrumb.List>
  </ChakraBreadcrumb.Root>
)
