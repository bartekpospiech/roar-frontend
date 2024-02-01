import { Box, Link, Text } from '@roar/ui'

export const AuthFooter = (): JSX.Element => (
  <Box mt={12} data-testid="auth-form.footer">
    <Text fontSize="md" data-testid="auth-form.footer.text">
      You need to download CLIQ Connect application to login with Local PD and C-key.
      <Link href="https://cliqconnect.assaabloy.com" color="brand.300" ml={1} isExternal>
        Download CLIQ Connect here.
      </Link>
    </Text>
  </Box>
)
