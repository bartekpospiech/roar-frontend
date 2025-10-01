import { useTranslation } from '@roar/locales'
import { Box, Button, Icon, Popover, Stack, Text } from '@roar/ui'
import { createElement, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

import { ProtectedComponent } from '@/components'

import { buttonStyles } from './navbar-styles'
import { NavbarComponentProps } from './navbar.enum'

export const NavbarPopoverItem = ({ name, icon, paths }: NavbarComponentProps) => {
  const { t } = useTranslation('translation')
  const location = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <Popover
      size="sm"
      id={name}
      variant="dark"
      open={open}
      onOpenChange={(e: { open: boolean }) => setOpen(e.open)}
      buttonTrigger={
        <Box>
          <Button size="md" variant="ghost" {...buttonStyles}>
            <Icon ml="-1" cursor="pointer" size="lg" h="6" w="6">
              {icon && createElement(icon)}
            </Icon>
          </Button>
        </Box>
      }
      positioning={{ placement: 'right-start' }}
      lazyMount
    >
      <Stack background="blackAlpha.900" px={2}>
        {paths.map(item =>
          'path' in item ? (
            <ProtectedComponent key={item.id} requiredPermissions={item.requiredPermissions}>
              <NavLink key={item.id} to={item.path} id={item.id}>
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <Button
                        size="md"
                        variant="ghost"
                        {...buttonStyles}
                        bg="{colors.brand.200}"
                        color="{colors.primary.default}"
                      >
                        {t(item.name)}
                      </Button>
                    ) : (
                      <Button size="md" variant="ghost" {...buttonStyles}>
                        {t(item.name)}
                      </Button>
                    )}
                  </>
                )}
              </NavLink>
            </ProtectedComponent>
          ) : (
            <Box key={item.id}>
              <Text my={3} ml={2} color="blackAlpha.400" fontSize="xs">
                {t(item.name)}
              </Text>
              {item.subPaths.map(subItem => (
                <ProtectedComponent key={subItem.id} requiredPermissions={subItem.requiredPermissions}>
                  <NavLink key={subItem.id} to={subItem.path} id={subItem.id}>
                    {({ isActive }) => (
                      <>
                        {isActive ? (
                          <Button
                            size="md"
                            variant="ghost"
                            {...buttonStyles}
                            bg="{colors.brand.200}"
                            color="{colors.primary.default}"
                          >
                            {t(subItem.name)}
                          </Button>
                        ) : (
                          <Button size="md" variant="ghost" {...buttonStyles}>
                            {t(subItem.name)}
                          </Button>
                        )}
                      </>
                    )}
                  </NavLink>
                </ProtectedComponent>
              ))}
            </Box>
          )
        )}
      </Stack>
    </Popover>
  )
}
