import { LogoIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Divider, Flex, Modal, Text } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import { useState } from 'react'

import PrivacyStatement from '@/app/views/privacy-statement'

const APP_VERSION = import.meta.env.VITE_APP_VERSION || 'Unknown Version'

export const AuthorizationFooter = (): JSX.Element => {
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
      <Divider orientation="vertical" borderColor="blackAlpha.700" />
      <Text fontSize="sm" color="blackAlpha.800" fontWeight="700">
        {APP_VERSION}
      </Text>
      <Divider orientation="vertical" borderColor="blackAlpha.700" />
      <Button size="sm" onClick={() => setIsOpen(true)} variant="ghost">
        Privacy Statement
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
