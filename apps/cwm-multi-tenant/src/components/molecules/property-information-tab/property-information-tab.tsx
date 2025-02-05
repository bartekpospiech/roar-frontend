import { EditIcon, PropertyIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Divider, Flex, Heading, Stack, Text } from '@roar/ui'
import { Tag } from '@roar/ui-v2'

import { ActivateAppUser } from '@/components'

type PropertyInformationTabProps = {
  data: {
    id: string
    identifier: string
    location: string
    status: string
    managedBy: string
    address: {
      street: string
      zipCode: string
      city: string
    }
  }
}

export const PropertyInformationTab = ({ data }: PropertyInformationTabProps): JSX.Element => {
  const { t } = useTranslation('properties')
  const valueStatus = data.status

  const variantMap: Record<string, 'subtle' | 'gray' | 'warning' | 'danger'> = {
    LOST: 'warning',
    BROKEN: 'danger',
    HANDED_OUT: 'subtle',
    IN_STOCK: 'gray',
  }

  const variant = variantMap[valueStatus] || 'gray'

  const formatLabel = (label: string) => {
    const lowerCasedLabel = label.toLowerCase()
    const words = lowerCasedLabel.split('_')
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1)
    return words.join(' ')
  }
  return (
    <Stack direction="row" spacing={6} w="full" my={6} alignItems="stretch">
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
          <PropertyIcon color="primary.light" fill="primary.light" />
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
            {data.identifier}
          </Heading>
          <Text fontSize="lg" mb={4}>
            {data.location}
          </Text>
          <Tag mb={6} variant={variant} width="auto" alignSelf="center">
            {formatLabel(valueStatus)}
          </Tag>
          <Button size="md" mb={4}>
            {t('hand_out_key')}
          </Button>
          <ActivateAppUser />
        </Flex>
      </Flex>
      <Box bgColor="white" py={9} px={7} w="full" borderRadius="lg" height="auto" flex="1">
        <Flex justifyContent="space-between" alignItems="center" mb={6}>
          <Heading color="brand.600" fontSize="md">
            {t('information')}
          </Heading>
          <Button variant="outline" size="sm" px={5}>
            <EditIcon mr={3} color="transparent" /> {t('edit')}
          </Button>
        </Flex>
        <Divider orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
        <Stack direction="row" gap={6}>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2}>
              {t('property_details.location')}
            </Heading>
            <Text fontSize="md" mb={4}>
              {data.address.city}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('property_details.street')}
            </Heading>
            <Text fontSize="md" mb={4}>
              {data.address.street}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('property_details.zip_code')}
            </Heading>
            <Text fontSize="md" mb={4}>
              {data.address.zipCode}
            </Text>
          </Flex>
          <Flex direction="column" flex="1">
            <Heading fontSize="sm" mb={2}>
              Managed by
            </Heading>
            <Text fontSize="lg" mb={4} textTransform="capitalize">
              {data.managedBy.toLocaleLowerCase()}
            </Text>
            <Heading fontSize="sm" mb={2}>
              {t('property_details.other_information')}
            </Heading>
            <Text fontSize="sm" mb={4}>
              Very important notes
            </Text>
          </Flex>
        </Stack>
      </Box>
    </Stack>
  )
}
