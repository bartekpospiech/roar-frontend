import { useTranslation } from '@roar/locales'
import { useMediaQuery } from '@roar/ui'
import { Box, Flex, Icon, Logo, Stack, Text } from '@roar/ui'
import { useDeferredValue } from 'react'
import { NavLink } from 'react-router-dom'

import { Views } from './navbar.enum'
import styles from './navbar.module.css'
import { navbarSchema } from './navbar.schema'

import logo from '/assets/logo-white.svg'

export const Navbar = (): JSX.Element => {
  const [isLargeDesktop] = useMediaQuery('(min-width: 1280px)')
  const deferredIsLargeDesktop = useDeferredValue(isLargeDesktop)
  const { t } = useTranslation()

  return (
    <Flex
      position="sticky"
      top="0"
      h="screen"
      direction="column"
      bg="blackAlpha.800"
      w={deferredIsLargeDesktop ? '2xs' : 28}
      minW={deferredIsLargeDesktop ? '2xs' : 28}
      align="center"
      py={{ base: 4, md: 16 }}
      data-testid={Views.NAVBAR}
    >
      <Logo src={logo} testid={Views.LOGO} />
      <Text lineHeight="8" color="white" fontSize={16} textAlign="center" letterSpacing="tight">
        Web Manager
      </Text>
      <Stack mt={10}>
        {navbarSchema.map(navbarItem => (
          <Box key={navbarItem.id}>
            {isLargeDesktop && (
              <Flex>
                <Icon icon={navbarItem.icon} textAlign="center" alignSelf="center" color="white" mr={2} size={6} />
                <Text
                  fontWeight="semibold"
                  fontSize="sm"
                  lineHeight={8}
                  color="white"
                  textTransform="uppercase"
                  textAlign="center"
                  my={3}
                >
                  {t(navbarItem.name)}
                </Text>
              </Flex>
            )}
            <Stack>
              {navbarItem?.paths.map(link => (
                <NavLink
                  key={link.id}
                  to={link.path}
                  className={({ isActive }) => (isActive ? styles.active : styles.inactive)}
                >
                  {deferredIsLargeDesktop ? (
                    <Text lineHeight="7" color="white" fontSize="xs">
                      {t(link.name)}
                    </Text>
                  ) : (
                    <Icon mt={6} icon={link.icon} textAlign="center" alignSelf="center" color="white" />
                  )}
                </NavLink>
              ))}
            </Stack>
          </Box>
        ))}
      </Stack>
    </Flex>
  )
}
