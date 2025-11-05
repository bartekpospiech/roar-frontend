import { useTranslation } from '@roar/locales'
import { Box, chakra, Text } from '@roar/ui'

export const AuthFooter = () => {
  const { t } = useTranslation()
  return (
    <Box mt={{ base: 6, xl: 12 }} data-testid="auth-form.footer">
      <Text fontSize="md" data-testid="auth-form.footer.text">
        {t('ccpc_requirement')}
        <chakra.a
          href="https://cliqconnect.assaabloy.com"
          color="brand.600"
          ml={1}
          target="_blank"
          rel="noreferrer noopener"
          data-testid="auth-form.footer.link"
        >
          {t('ccpc_download')}
        </chakra.a>
      </Text>
    </Box>
  )
}
