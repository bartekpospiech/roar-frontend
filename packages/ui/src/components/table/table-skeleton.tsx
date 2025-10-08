import { Flex, Skeleton, SkeletonCircle, Stack } from '@chakra-ui/react'

export const TableSkeleton = ({ limit, customize }: { limit: number; customize: boolean }) => (
  <Stack data-testid="table-loading">
    {customize && <Skeleton variant="shine" h={8} w="10%" borderRadius={6} css={cssDark} ml="auto" />}
    {Array.from({ length: Number(limit) }).map((_, index) => (
      <Flex key={index} justify="space-between" align="center" gap={8}>
        <Skeleton variant="shine" h={12} w="full" borderRadius={6} css={cssLight} />
      </Flex>
    ))}
    <Flex justify="space-between" align="center">
      <Flex gap={4} align="center">
        <Skeleton variant="shine" h={8} w="120px" borderRadius={6} css={cssDark} />
        <Skeleton variant="shine" h={10} w="60px" borderRadius={6} css={cssDark} />
      </Flex>
      <Flex gap={4}>
        {Array.from({ length: 5 }).map((_, index) => (
          <SkeletonCircle key={index} variant="shine" size={8} css={cssDark} />
        ))}
      </Flex>
      <Skeleton variant="shine" h={8} w="10%" borderRadius={6} css={cssDark} />
    </Flex>
  </Stack>
)

const cssDark = {
  '--start-color': 'colors.gray.200',
  '--end-color': 'colors.gray.300',
}

const cssLight = {
  '--start-color': 'colors.gray.100',
  '--end-color': 'colors.gray.200',
}
