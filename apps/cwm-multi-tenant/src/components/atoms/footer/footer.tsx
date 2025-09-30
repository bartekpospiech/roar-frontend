import { LogoIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Button, Flex, Modal, Separator, Text } from '@roar/ui'
import { useState } from 'react'

import PrivacyStatement from '@/app/views/privacy-statement'

const APP_VERSION = import.meta.env.VITE_APP_VERSION || 'Unknown Version'

export const AuthorizationFooter = (): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useTranslation('translation')
  return (
    <Flex
      mt="auto"
      gap={4}
      p={4}
      pr={0}
      bgColor="white"
      align="center"
      borderTop="1px"
      borderTopColor="blackAlpha.400"
      data-testid="footer"
    >
      <Text fontSize="sm" color="blackAlpha.700">
        © ASSA ABLOY
      </Text>
      <Separator orientation="vertical" h={4} borderColor="blackAlpha.700" w="1px" />
      <Text fontSize="sm" color="blackAlpha.800" fontWeight="700">
        {APP_VERSION}
      </Text>
      <Separator orientation="vertical" h={4} borderColor="blackAlpha.700" w="1px" />
      <Button size="sm" onClick={() => setIsOpen(true)} variant="ghost">
        <Text color="blackAlpha.700">{t('privacy_statement')}</Text>
      </Button>
      <LogoIcon ml="auto" />
      <Modal
        onClose={() => setIsOpen(false)}
        isOpen={isOpen}
        save={t('ok')}
        cancel={t('close')}
        onSaveHandle={() => setIsOpen(false)}
        size="full"
      >
        <PrivacyStatement />
      </Modal>
    </Flex>
  )
}
