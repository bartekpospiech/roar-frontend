import { Flex, Text } from '@roar/ui'
import Link from 'next/link'

const Page = (): JSX.Element => (
  <main>
    <Flex direction="column" justify="space-between" align="center" mt={20}>
      <Link href="http://localhost:3001" replace>
        <Text>CWM Multi Tenant</Text>
      </Link>
      <Link href="http://localhost:3002" replace>
        <Text>CWM Standard</Text>
      </Link>
    </Flex>
  </main>
)

export default Page
