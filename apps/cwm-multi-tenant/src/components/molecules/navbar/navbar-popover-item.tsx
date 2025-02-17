import { useTranslation } from '@roar/locales'
import { Box, Icon, Popover, Stack, Text } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import { NavLink } from 'react-router-dom'

import { buttonStyles } from './navbar-styles'
import { NavbarComponentProps } from './navbar.enum'

export const NavbarPopoverItem = ({ name, icon, paths }: NavbarComponentProps) => {
  const { t } = useTranslation('translation')

  return (
    <Popover
      size="sm"
      id={name}
      variant="dark"
      contentMargin={2}
      buttonTrigger={
        <Box>
          <Button size="md" variant="ghost" {...buttonStyles}>
            <Icon icon={icon} ml="-1" cursor="pointer" />
          </Button>
        </Box>
      }
      placement="right-start"
    >
      <Stack background="blackAlpha.900" px={2}>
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
            <Box key={item.id}>
              <Text my={3} ml={2} color="blackAlpha.400" fontSize="xs">
                {t(item.name)}
              </Text>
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
            </Box>
          )
        )}
      </Stack>
    </Popover>
  )
}
