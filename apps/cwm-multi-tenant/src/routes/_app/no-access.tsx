import { HomeIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Flex, Heading, Text } from '@roar/ui'
import { createFileRoute, Link } from '@tanstack/react-router'

const NoAccess = () => {
  const { t } = useTranslation()

  return (
    <Flex h="full" w="full" alignItems="center" justifyContent="center" direction="column" gap={4}>
      <Heading>{t('no_access')}</Heading>
      <Text>{t('no_access_description')}</Text>
      <Link to="/dashboard">
        <Flex alignItems="center" justifyContent="center" gap={2} bg="brand.600" p={3} borderRadius="md" color="white">
          <HomeIcon />
          {t('home_page')}
        </Flex>
      </Link>
    </Flex>
  )
}

export const Route = createFileRoute('/_app/no-access')({
  component: NoAccess,
})
