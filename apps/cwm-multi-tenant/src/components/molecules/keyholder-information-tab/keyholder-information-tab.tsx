import { EditIcon, KeyholderIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Flex, Heading, Separator, Stack, Text } from '@roar/ui'

export const KeyholderInformationTab = () => {
  const { t } = useTranslation('properties')

  return (
    <Stack direction="row" gap={6} w="full" my={6} alignItems="stretch">
      <Flex direction="column" justifyContent="flex-start" alignItems="center">
        <Flex
          direction="initial"
          bgColor="brand.200"
          border="1px solid"
          borderColor="primary.light"
          justifyContent="center"
          alignItems="center"
          borderRadius="full"
          p={4}
          mt="0px"
          zIndex={2}
        >
          <KeyholderIcon color="primary.light" fill="primary.light" />
        </Flex>
        <Flex
          direction="column"
          textAlign="center"
          bgColor="white"
          p={14}
          pt={20}
          w="274px"
          h="full"
          borderRadius="lg"
          mt="-2.5rem"
          zIndex={1}
        >
          <Heading fontSize="lg" mb={2}>
            David Burton
          </Heading>
          <Text fontSize="lg">123456</Text>
          <Button size="md" mb={4} fontWeight={400}>
            Hand out key
          </Button>
          <Button size="md" mb={4} fontWeight={400} variant="outline">
            Deactivate
          </Button>
          <Button size="md" mb={4} fontWeight={400} variant="outline" colorPalette="red">
            Delete
          </Button>
        </Flex>
      </Flex>
      <Box bgColor="white" py={9} px={7} w="full" borderRadius="lg" height="auto" flex="1">
        <Flex justifyContent="space-between" alignItems="center" mb={6}>
          <Heading color="brand.600" fontSize="md">
            Information
          </Heading>
          <Button variant="outline" size="sm" px={5} onClick={() => {}}>
            <EditIcon color="transparent" /> {t('edit')}
          </Button>
        </Flex>
        <Separator orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
        <Stack direction="row" gap={10}>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2}>
              Email
            </Heading>
            <Text mb={4}>dawid@gmail.com</Text>
            <Heading fontSize="sm" mb={2}>
              Phone
            </Heading>
            <Text fontSize="md" mb={4}>
              +46704419837
            </Text>
            <Heading fontSize="sm" mb={2}>
              Company
            </Heading>
            <Text mb={4} textTransform="capitalize">
              ASSA ABLOY
            </Text>
            <Heading fontSize="sm" mb={2}>
              Department
            </Heading>
            <Text mb={4} textTransform="capitalize">
              Department 1
            </Text>
          </Flex>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2}>
              Location
            </Heading>
            <Text fontSize="md" mb={4} wordBreak="break-all" overflowWrap="break-word">
              Bjurhovda
            </Text>
            <Heading fontSize="sm" mb={2}>
              Street
            </Heading>
            <Text mb={4} wordBreak="break-all" overflowWrap="break-word">
              Karlskronavägen 30
            </Text>
            <Heading fontSize="sm" mb={2}>
              Postcode
            </Heading>
            <Text mb={4} wordBreak="break-all" overflowWrap="break-word">
              111 11
            </Text>
            <Heading fontSize="sm" mb={2}>
              City
            </Heading>
            <Text mb={4} wordBreak="break-all" overflowWrap="break-word">
              Krakow
            </Text>
          </Flex>
        </Stack>
      </Box>
    </Stack>
  )
}
