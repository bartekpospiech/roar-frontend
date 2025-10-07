import { useTranslation } from '@roar/locales'
import { Box, Link, Text } from '@roar/ui'

export const AuthFooter = () => {
  const { t } = useTranslation()
  return (
    <Box mt={{ base: 6, xl: 12 }} data-testid="auth-form.footer">
      <Text fontSize="md" data-testid="auth-form.footer.text">
        {t('ccpc_requirement')}
        <Link
          href="https://cliqconnect.assaabloy.com"
          color="brand.600"
          ml={1}
          isExternal
          target="_blank"
          rel="noreferrer"
          data-testid="auth-form.footer.link"
        >
          {t('ccpc_download')}
        </Link>
      </Text>
    </Box>
  )
}
