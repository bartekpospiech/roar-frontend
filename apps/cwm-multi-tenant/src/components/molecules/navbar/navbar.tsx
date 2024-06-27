import { AppLogoIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Flex, Stack, Text } from '@roar/ui'

import { NavbarItem } from './navbar-item'
import { Views } from './navbar.enum'
import { navbarSchema } from './navbar.schema'

export const Navbar = (): JSX.Element => {
  const { t } = useTranslation()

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
          <Stack spacing="2">
            {navbarSchema.map(({ name, id, icon, paths }) => (
              <NavbarItem key={id} name={t(name)} icon={icon} paths={paths} />
            ))}
          </Stack>
        </Box>
      </Stack>
    </Flex>
  )
}
