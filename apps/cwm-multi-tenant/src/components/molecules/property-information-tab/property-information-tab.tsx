import { EditIcon, PropertyIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Divider, Flex, Heading, Stack, Tag, Text } from '@roar/ui'

import { ActivateAppUser } from '@/components'

type PropertyInformationTabProps = {
  data: {
    location: string
    city: string
    street: string
    zipCode: string
    identifier: string
  }
}

export const PropertyInformationTab = ({ data }: PropertyInformationTabProps): JSX.Element => {
  const { t } = useTranslation()
  return (
    <Stack direction="row" spacing={6} w="full" my={6}>
      <Flex direction="column" justifyContent="center" alignItems="center">
        <Flex
          direction="initial"
          bgColor="brand.200"
          justifyContent="center"
          alignItems="center"
          borderRadius="full"
          p={4}
          mt="0px"
          zIndex={2}
        >
          <PropertyIcon color="primary.light" fill="primary.light" />
        </Flex>
        <Flex
          direction="column"
          textAlign="center"
          bgColor="white"
          p={14}
          pt={20}
          borderRadius="lg"
          mt="-2.5rem"
          zIndex={1}
        >
          <Heading size="md" mb={2}>
            {data.identifier}
          </Heading>
          <Text fontSize="lg" mb={4}>
            {data.location}
          </Text>
          <Tag label="Handed out" mb={6} width="auto" alignSelf="center" />
          <Button size="md" mb={4}>
            {t('hand_out_key')}
          </Button>
          <ActivateAppUser />
        </Flex>
      </Flex>
      <Box bgColor="white" p={12} w="full" borderRadius="lg" height="auto">
        <Flex justifyContent="space-between" alignItems="center" mb={6}>
          <Heading color="brand.600" fontSize="lg">
            {t('property_details.information')}
          </Heading>
          <Button variant="outline" size="md">
            <EditIcon mr={3} color="brand.300" /> {t('edit')}
          </Button>
        </Flex>
        <Divider orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
        <Stack direction="row" gap={6}>
          <Flex direction="column" flex="1">
            <Heading size="md" mb={2}>
              {t('property_details.location')}
            </Heading>
            <Text fontSize="lg" mb={4}>
              {data.city}
            </Text>
            <Heading size="md" mb={2}>
              Street
            </Heading>
            <Text fontSize="lg" mb={4}>
              {data.street}
            </Text>
            <Heading size="md" mb={2}>
              Zip code
            </Heading>
            <Text fontSize="lg" mb={4}>
              {data.zipCode}
            </Text>
          </Flex>
          <Flex direction="column" flex="1">
            <Heading size="md" mb={2}>
              {t('property_details.rooms')}
            </Heading>
            <Text fontSize="lg" mb={4}>
              2
            </Text>
            <Heading size="md" mb={2}>
              {t('property_details.other_information')}
            </Heading>
            <Text fontSize="lg" mb={4}>
              Very important notes
            </Text>
          </Flex>
        </Stack>
      </Box>
    </Stack>
  )
}
