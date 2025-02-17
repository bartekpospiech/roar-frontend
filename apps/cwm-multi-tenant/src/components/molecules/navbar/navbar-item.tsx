import { ChevronDownIcon, ChevronUpIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Collapse, Flex, Icon, Stack, Text, useDisclosure } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import { NavLink, useLocation } from 'react-router-dom'

import { buttonStyles } from './navbar-styles'
import { NavbarComponentProps, Path } from './navbar.enum'

export const NavbarItem = ({ name, icon, paths }: NavbarComponentProps) => {
  const { pathname } = useLocation()

  const isPath = (item: Path | { subPaths: Path[] }): item is Path => 'path' in item
  const currentPath = paths.find(item => isPath(item) && item.path === pathname)

  const { isOpen, onToggle } = useDisclosure({
    defaultIsOpen: !!currentPath,
  })
  const { t } = useTranslation('translation')

  return (
    <Box>
      <Button variant="ghost" onClick={onToggle} {...buttonStyles} size="md">
        <Flex gap="3" alignItems="center" justifyContent="space-between">
          <Icon icon={icon} ml="-1" />
          {t(name)}
        </Flex>
        {isOpen ? (
          <ChevronUpIcon strokeWidth="1" ml="auto" w={5} pr={1} />
        ) : (
          <ChevronDownIcon strokeWidth="1" ml="auto" w={5} pr={1} />
        )}
      </Button>
      <Collapse in={isOpen} animateOpacity>
        <Stack spacing="1" alignItems="stretch" ps="10" py="1">
          {paths.map(item =>
            'path' in item ? (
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
            ) : (
              <Box key={item.id} ml={-4}>
                <Text my={3} ml={-3} color="blackAlpha.400" fontSize="xs">
                  {t(item.name)}
                </Text>
                <Stack spacing="1" ps="4">
                  {item.subPaths.map(subItem => (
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
                  ))}
                </Stack>
              </Box>
            )
          )}
        </Stack>
      </Collapse>
    </Box>
  )
}
