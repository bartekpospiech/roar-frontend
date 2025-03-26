import {
  AppLogoIcon,
  BulbIcon,
  ClipboardIcon,
  CogWheelMenuIcon,
  HomeIcon,
  KeyIcon,
  LockIcon,
  PropertyIcon,
} from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Divider, Flex, Stack, Text, useMediaQuery } from '@roar/ui'
import { Button, CloseButton, Tag } from '@roar/ui-v2'
import { useDeferredValue, useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

import { AppRoute, requiredPermissions } from '@/app/routes'
import { ProtectedComponent } from '@/components'

import { NavbarItem } from './navbar-item'
import { NavbarPopoverItem } from './navbar-popover-item'
import { buttonStyles } from './navbar-styles'
import { Views } from './navbar.enum'
import { navbarSchema } from './navbar.schema'

export const Navbar = (): JSX.Element => {
  const { t } = useTranslation('translation')
  const [isLargeDesktop] = useMediaQuery('(min-width: 1440px)')
  const defferedIsLargeDesktop = useDeferredValue(isLargeDesktop)
  const [isCollapsed, setIsCollapsed] = useState(false)
  useEffect(() => {
    setIsCollapsed(!defferedIsLargeDesktop)
  }, [defferedIsLargeDesktop])

  const toggleNavbar = () => setIsCollapsed(prev => !prev)

  const [openItemId, setOpenItemId] = useState<string | null>(null)

  const handleToggleItem = (id: string) => {
    setOpenItemId(prev => (prev === id ? null : id))
  }

  return (
    <Flex as="section" minH="100vh">
      <Stack
        flex="1"
        maxW={isCollapsed ? 14 : 72}
        py={{ base: '6', sm: '8' }}
        px={{ base: '4', sm: isCollapsed ? '2' : '6' }}
        w={isCollapsed ? 14 : 72}
        bg="blackAlpha.900"
        color="whiteAlpha.300"
        borderRightWidth="1px"
        justifyContent="space-between"
        position="sticky"
        top="0"
        overflow="visible"
        zIndex="10"
        data-testid={Views.NAVBAR}
      >
        <Box>
          <Flex mb="8" alignItems="flex-start">
            <AppLogoIcon onClick={toggleNavbar} cursor="pointer" mt={0.5} />
            {!isCollapsed && (
              <>
                <Text fontSize="lg" fontWeight="bold" ml="1" color="white" transition="max-width 0.3s ease">
                  Web manager
                </Text>
                <CloseButton
                  h="32px"
                  minW={0}
                  w="32px"
                  onClick={toggleNavbar}
                  color="{colors.primary.light}"
                  _hover={{ bg: '{colors.blackAlpha.100}' }}
                  ml="auto"
                />
              </>
            )}
          </Flex>
          <Stack spacing="2" w="full">
            <NavLink to={AppRoute.DASHBOARD}>
              <Button size="md" variant="ghost" {...buttonStyles} pl={4}>
                <HomeIcon mr="2" ml="-2" /> {!isCollapsed && t('home')}
              </Button>
            </NavLink>
            {navbarSchema.map(({ name, id, icon, paths }) => {
              const Component = isCollapsed ? NavbarPopoverItem : NavbarItem
              return (
                <Component
                  key={id}
                  name={name}
                  icon={icon}
                  paths={paths}
                  isOpen={openItemId === id}
                  onToggle={() => handleToggleItem(id)}
                />
              )
            })}
            <Divider borderColor="blackAlpha.600" h="1px" w="100%" orientation="horizontal" my="1" />
            <NavLink to={AppRoute.DASHBOARD}>
              <Button size="md" variant="ghost" {...buttonStyles} pl={3}>
                <Flex alignItems="center" justifyContent="space-between" w="full">
                  <ClipboardIcon mr="4" ml={isCollapsed ? '-1' : '-2'} /> {!isCollapsed && t('approvals')}
                  <Tag
                    size="sm"
                    borderRadius="full"
                    ml="auto"
                    fontWeight="700"
                    bgColor="red.800"
                    color="white"
                    borderColor="red.800"
                    boxShadow="md"
                    position={isCollapsed ? 'absolute' : 'relative'}
                    right={isCollapsed ? '-1' : 'auto'}
                    top={isCollapsed ? '-1' : 'auto'}
                  >
                    2
                  </Tag>
                </Flex>
              </Button>
            </NavLink>
            <NavLink to={AppRoute.DASHBOARD}>
              <Button size="md" variant="ghost" {...buttonStyles} pl={3}>
                <BulbIcon mr="4" ml={isCollapsed ? '-1' : '-2'} /> {!isCollapsed && t('help')}
              </Button>
            </NavLink>
            <Divider borderColor="blackAlpha.600" h="1px" w="100%" orientation="horizontal" my="1" />
            <Text fontSize="xs" color="blackAlpha.300" casing="uppercase">
              {!isCollapsed && t('shortcuts')}
            </Text>
            <ProtectedComponent requiredPermissions={requiredPermissions.PROPERTY_LIST}>
              <NavLink to={AppRoute.PROPERTIES.PROPERTY_LIST}>
                <Button size="md" variant="ghost" {...buttonStyles} pl={3}>
                  <PropertyIcon mr="4" ml={isCollapsed ? '-1' : '-2'} h="6" w="6" fill="white" color="transparent" />
                  {!isCollapsed && t('properties')}
                </Button>
              </NavLink>
            </ProtectedComponent>
            <ProtectedComponent requiredPermissions={requiredPermissions.KEY_LIST}>
              <NavLink to={AppRoute.KEYS.KEY_LIST}>
                <Button size="md" variant="ghost" {...buttonStyles} pl={3}>
                  <KeyIcon fill="white" color="transparent" mr="4" ml={isCollapsed ? '-1' : '-2'} />{' '}
                  {!isCollapsed && t('keys')}
                </Button>
              </NavLink>
            </ProtectedComponent>
            <ProtectedComponent requiredPermissions={requiredPermissions.CYLINDER_LIST}>
              <NavLink to={AppRoute.CYLINDERS.CYLINDER_LIST}>
                <Button size="md" variant="ghost" {...buttonStyles} pl={3}>
                  <LockIcon fill="white" color="transparent" mr="4" ml={isCollapsed ? '-1' : '-2'} />{' '}
                  {!isCollapsed && t('cylinders')}
                </Button>
              </NavLink>
            </ProtectedComponent>
            <ProtectedComponent requiredPermissions={requiredPermissions.SYSTEM_SETTING}>
              <NavLink to={AppRoute.SYSTEM_SETTINGS}>
                <Button size="md" variant="ghost" {...buttonStyles} pl={3}>
                  <CogWheelMenuIcon fill="white" color="transparent" mr="4" ml={isCollapsed ? '-1' : '-2'} />{' '}
                  {!isCollapsed && t('system_settings')}
                </Button>
              </NavLink>
            </ProtectedComponent>
          </Stack>
        </Box>
      </Stack>
    </Flex>
  )
}
