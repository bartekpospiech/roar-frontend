import { Flex, Image, Show } from '@roar/ui'
import { Route, Routes } from 'react-router-dom'

import { Footer, Header } from '@/components'

import { InformationNotice, LicenseAgreement, Login } from '../views'

export const RoutesDesktop = (): JSX.Element => (
  <Show above="md">
    <Flex h="screen" direction="column" bgColor="brand.100">
      <Flex direction="row" flex="1">
        <Flex w={{ base: '2xl', '2xl': '3xl' }} h="full" p={4} direction="column" bgColor="white">
          <Header />
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/license" element={<LicenseAgreement />} />
            <Route path="/notice" element={<InformationNotice />} />
          </Routes>
        </Flex>
        <Flex justifyContent="center" alignItems="center" flex="1" px={{ base: 6, '2xl': 0 }}>
          <Image src="/assets/login.svg" alt="CLIQ Products" maxW="527" maxH="595px" w="full" />
        </Flex>
      </Flex>
      <Footer />
    </Flex>
  </Show>
)
