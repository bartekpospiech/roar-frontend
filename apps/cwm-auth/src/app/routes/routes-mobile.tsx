import { LogoIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Flex, Heading, Image, Show } from '@roar/ui'

export const RoutesMobile = (): JSX.Element => {
  const { t } = useTranslation()
  return (
    <Show below="md">
      <Flex direction="column" justify="center" align="center" h="screen" gap={4}>
        <Image src="/not_found.png" alt="Not Found" h="auto" w="auto" />
        <Heading as="h1" size={['md', 'xl']} textAlign="center" w="auto" maxW="xl" color="blackAplha.800">
          {t('mobile_missing')}
        </Heading>
        <LogoIcon position="absolute" bottom={4} right={0} />
      </Flex>
    </Show>
  )
}
