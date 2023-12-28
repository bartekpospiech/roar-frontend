import { Button, Flex, Text } from '@roar/ui'
import Link from 'next/link'

export default function Page(): JSX.Element {
  return (
    <main>
      <Flex direction="column" justify="space-between" align="center" h={40}>
        <Link href="http://localhost:3001" replace>
          <Text>CWM Multi Tenant</Text>
        </Link>
        <Link href="http://localhost:3002" replace>
          <Text>CWM Standard</Text>
        </Link>
        <Button size="lg">Click me</Button>
      </Flex>
    </main>
  )
}
