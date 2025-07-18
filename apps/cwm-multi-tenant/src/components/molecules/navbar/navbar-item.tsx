import { ChevronDownIcon, ChevronUpIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, CollapsibleContent, CollapsibleRoot, CollapsibleTrigger, Flex, Icon, Stack, Text } from '@roar/ui'
import { createElement } from 'react'
import { NavLink } from 'react-router-dom'

import { ProtectedComponent } from '@/components'

import { buttonStyles } from './navbar-styles'
import { NavbarComponentProps } from './navbar.enum'

export const NavbarItem = ({ name, icon, paths, isOpen, onToggle }: NavbarComponentProps) => {
  const { t } = useTranslation('translation')

  return (
    <CollapsibleRoot open={isOpen}>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" onClick={onToggle} {...buttonStyles} size="md">
          <Flex gap="3" alignItems="center" justifyContent="space-between">
            <Icon ml="-1" size="lg" h="6" w="6">
              {icon && createElement(icon)}
            </Icon>
            {t(name)}
          </Flex>
          {isOpen ? (
            <ChevronUpIcon strokeWidth="1" ml="auto" w={5} pr={1} />
          ) : (
            <ChevronDownIcon strokeWidth="1" ml="auto" w={5} pr={1} />
          )}
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <Stack gap={1} alignItems="stretch" ps="10" py="1">
          {paths.map(item =>
            'path' in item ? (
              <ProtectedComponent key={item.id} requiredPermissions={item.requiredPermissions}>
                <NavLink to={item.path} id={item.id}>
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
              <Box key={item.id} ml={-4}>
                <Text my={3} ml={-3} color="blackAlpha.400" fontSize="xs">
                  {t(item.name)}
                </Text>
                <Stack gap={1} ps="4">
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
                </Stack>
              </Box>
            )
          )}
        </Stack>
      </CollapsibleContent>
    </CollapsibleRoot>
  )
}
