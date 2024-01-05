import { Box, Link, Text } from '@roar/ui'

export const AuthFooter = () => (
  <Box mt={40}>
    <Text fontSize="md">
      You need to download CLIQ Connect application to login with Local PD and C-key.
      <Link href="/" color="brand.300" ml={1}>
        Download CLIQ Connect here.
      </Link>
    </Text>
  </Box>
)
