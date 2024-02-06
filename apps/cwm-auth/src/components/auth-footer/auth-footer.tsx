import { useTranslation } from '@roar/locales'
import { Box, Link, Text } from '@roar/ui'

export const AuthFooter = (): JSX.Element => {
  const { t } = useTranslation()
  return (
    <Box mt={12} data-testid="auth-form.footer">
      <Text fontSize="md" data-testid="auth-form.footer.text">
        {t('ccpc_requirement')}
        <Link href="https://cliqconnect.assaabloy.com" color="brand.300" ml={1} isExternal>
          {t('ccpc_download')}
        </Link>
      </Text>
    </Box>
  )
}
