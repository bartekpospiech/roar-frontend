import { ChevronDownIcon, ChevronUpIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { As, Box, Button, Collapse, Flex, Icon, Stack, Text, useDisclosure } from '@roar/ui'
import { NavLink, useLocation } from 'react-router-dom'

type NavbarItemProps = {
  name: string
  icon: As
  paths: { name: string; path: string; id: string; icon: As }[]
}

export const NavbarItem = ({ name, icon, paths }: NavbarItemProps) => {
  const { pathname } = useLocation()
  const currentPath = paths.find(item => item.path === pathname)
  const { isOpen, onToggle } = useDisclosure({ defaultIsOpen: currentPath?.path === pathname })
  const { t } = useTranslation('translation')

  return (
    <Box>
      <Button variant="ghost" onClick={onToggle} justifyContent="space-between" width="full" size="md" w="full">
        <Flex gap="3" alignItems="center" justifyContent="space-between">
          <Icon icon={icon} fill="whiteAlpha.600" stroke="whiteAlpha.600" strokeWidth="1" />
          <Text color="blackAlpha.300" fontSize="sm">
            {t(name)}
          </Text>
        </Flex>
        {isOpen ? (
          <ChevronUpIcon fill="whiteAlpha.600" stroke="whiteAlpha.600" strokeWidth="1" ml="auto" w={4} />
        ) : (
          <ChevronDownIcon fill="whiteAlpha.600" stroke="whiteAlpha.600" strokeWidth="1" ml="auto" w={4} />
        )}
      </Button>
      <Collapse in={isOpen} animateOpacity>
        <Stack spacing="1" alignItems="stretch" ps="8" py="1">
          {paths.map(item => (
            <NavLink key={item.id} to={item.path}>
              {({ isActive }) => (
                <>
                  {isActive ? (
                    <Button size="md" variant="ghost" {...butonStyles} bg="brand.200" color="brand.800">
                      {t(item.name)}
                    </Button>
                  ) : (
                    <Button size="md" variant="ghost" {...butonStyles}>
                      {t(item.name)}
                    </Button>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </Stack>
      </Collapse>
    </Box>
  )
}

const butonStyles = {
  justifyContent: 'flex-start',
  w: 'full',
  color: 'blackAlpha.300',
  pl: '3',
  fontSize: 'sm',
  _hover: {
    bg: 'brand.200',
    color: 'brand.800',
  },
}
