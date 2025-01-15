import { AppLogoIcon, BulbIcon, ClipboardIcon, HomeIcon, KeyIcon, PropertyIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Divider, Flex, Stack, Tag, Text } from '@roar/ui'
import { NavLink } from 'react-router-dom'

import { AppRoute } from '@/app/routes/app-route'

import { NavbarItem } from './navbar-item'
import { Views } from './navbar.enum'
import { navbarSchema } from './navbar.schema'

export const Navbar = (): JSX.Element => {
  const { t } = useTranslation('translation')

  return (
    <Flex as="section" minH="100vh">
      <Stack
        flex="1"
        maxW={{ base: 'full', sm: 'xs' }}
        py={{ base: '6', sm: '8' }}
        px={{ base: '4', sm: '6' }}
        w="sm"
        bg="blackAlpha.900"
        color="whiteAlpha.300"
        borderRightWidth="1px"
        justifyContent="space-between"
        data-testid={Views.NAVBAR}
      >
        <Box>
          <Flex mb="8" alignItems="flex-start">
            <AppLogoIcon />
            <Text fontSize="lg" fontWeight="bold" ml="1" color="white">
              Web manager
            </Text>
          </Flex>
          <Stack spacing="2" w="full">
            <NavLink to={AppRoute.DASHBOARD}>
              <Button size="md" variant="ghost" {...butonStyles}>
                <HomeIcon mr="4" ml="-2" /> {t('home')}
              </Button>
            </NavLink>
            {navbarSchema.map(({ name, id, icon, paths }) => (
              <NavbarItem key={id} name={name} icon={icon} paths={paths} />
            ))}
            <Divider borderColor="blackAlpha.600" h="1px" w="100%" orientation="horizontal" my="4" />
            <NavLink to={AppRoute.DASHBOARD}>
              <Button size="md" variant="ghost" {...butonStyles}>
                <Flex alignItems="center" justifyContent="space-between" w="full">
                  <ClipboardIcon mr="4" ml="-2" /> {t('approvals')}
                  <Tag label="2" variant="danger" size="sm" borderRadius="full" ml="auto" fontWeight="700" />
                </Flex>
              </Button>
            </NavLink>
            <NavLink to={AppRoute.DASHBOARD}>
              <Button size="md" variant="ghost" {...butonStyles}>
                <BulbIcon mr="4" ml="-2" /> {t('help')}
              </Button>
            </NavLink>
            <Divider borderColor="blackAlpha.600" h="1px" w="100%" orientation="horizontal" my="4" />
            <Text fontSize="sm" color="blackAlpha.300" casing="uppercase">
              {t('my_shortcuts')}
            </Text>
            <NavLink to={AppRoute.PROPERTIES.PROPERTY_LIST}>
              <Button size="md" variant="ghost" {...butonStyles}>
                <PropertyIcon mr="4" ml="-2" h="6" w="6" fill="white" />
                {t('properties')}
              </Button>
            </NavLink>
            <NavLink to={AppRoute.KEYS.KEY_LIST}>
              <Button size="md" variant="ghost" {...butonStyles}>
                <KeyIcon mr="4" ml="-2" /> {t('keys')}
              </Button>
            </NavLink>
          </Stack>
        </Box>
      </Stack>
    </Flex>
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
