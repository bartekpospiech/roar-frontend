import { ArrowLeftIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Center, Flex, Heading, Image, Text } from '@roar/ui'
import { Link } from '@tanstack/react-router'

import notFound from './404_page.svg'

type NotFoundPageProps = {
  insideLayout?: boolean
}

export const NotFoundPage = ({ insideLayout }: NotFoundPageProps) => {
  const { t } = useTranslation()
  return (
    <Center h={insideLayout ? 'full' : 'screen'} mx="auto">
      <Flex width="1120px" alignItems="center" justifyContent="space-between" gap={28}>
        <Image src={notFound} />
        <Box>
          <Heading size="4xl" fontWeight="semibold">
            {t('404_page_title')}
          </Heading>
          <Text mt={10} fontSize="2xl">
            {t('404_page_description')}
          </Text>
          <Button variant="solid" asChild mt={24} fontWeight={600}>
            <Link to="/dashboard">
              <ArrowLeftIcon w={6} h={6} />
              {t('404_page_button')}
            </Link>
          </Button>
        </Box>
      </Flex>
    </Center>
  )
}
