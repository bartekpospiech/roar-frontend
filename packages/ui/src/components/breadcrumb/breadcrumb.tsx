import { BreadcrumbRootProps, Breadcrumb as ChakraBreadcrumb } from '@chakra-ui/react'
import { ChevronRightIcon } from '@roar/icons'
import { Link } from '@tanstack/react-router'

import { Flex } from '../flex/flex'

type BreadcrumbProps = {
  paths: { label: string; to?: string }[]
} & BreadcrumbRootProps

export const Breadcrumb = ({ paths }: BreadcrumbProps) => (
  <ChakraBreadcrumb.Root size="sm">
    <ChakraBreadcrumb.List>
      {paths.map(({ label, to }, index) => (
        <Flex key={index} align="center">
          {index > 0 && (
            <ChakraBreadcrumb.Separator asChild mx={2}>
              <ChevronRightIcon />
            </ChakraBreadcrumb.Separator>
          )}
          <ChakraBreadcrumb.Item>
            <ChakraBreadcrumb.Link asChild>
              <Link to={to} disabled={!to}>
                {label}
              </Link>
            </ChakraBreadcrumb.Link>
          </ChakraBreadcrumb.Item>
        </Flex>
      ))}
    </ChakraBreadcrumb.List>
  </ChakraBreadcrumb.Root>
)
