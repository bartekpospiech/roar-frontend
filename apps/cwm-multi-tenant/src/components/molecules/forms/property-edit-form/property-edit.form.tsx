import { zodResolver } from '@hookform/resolvers/zod'
import { PropertyDetailsUpdateRequest } from '@roar/api'
import { PropertyDetails } from '@roar/api'
import { PropertyIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Flex, Form, Heading, Input, Separator, Stack, Tag, Text, Tooltip } from '@roar/ui'
import { formatLabel, variantMap } from '@roar/utils'
import { useBlocker } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import { ConfirmationModal } from '@/components'

import { PropertyEditFields, PropertyEditLabels } from './property-edit.enum'
import { usePropertyInformationSchema } from './use-property-edit.schema'

type PropertyEditFormProps = {
  onEditExit: () => void
  onSubmit: (data: PropertyDetailsUpdateRequest) => void
  isPending: boolean
  data: PropertyDetails
}

export const PropertyEditForm = ({ onEditExit, onSubmit, isPending, data }: PropertyEditFormProps) => {
  const { t } = useTranslation('properties')
  const { propertyInformationSchema } = usePropertyInformationSchema()
  const [isModalOpen, setModalOpen] = useState(false)

  const defaultValues = {
    address: data.address,
    name: data.name,
    email: data.email,
    location: data.location ?? '',
    otherInformation: data.otherInformation ?? '',
  }

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors, touchedFields, isDirty, dirtyFields },
  } = useForm<PropertyDetailsUpdateRequest>({
    defaultValues,
    resolver: zodResolver(propertyInformationSchema),
  })

  const {
    proceed,
    reset: blockerReset,
    status,
  } = useBlocker({
    shouldBlockFn: ({ current, next }) =>
      isDirty && (current.pathname !== next.pathname || current.search !== next.search),
    withResolver: true,
  })

  useEffect(() => {
    reset(defaultValues)
  }, [data])

  const getDirtyValues = (data: PropertyDetailsUpdateRequest) => {
    let address

    if (dirtyFields.address) {
      address = {
        city: dirtyFields.address.city ? data.address?.city : undefined,
        street: dirtyFields.address.street ? data.address?.street : undefined,
        zipCode: dirtyFields.address.zipCode ? data.address?.zipCode : undefined,
      }
    }

    const email = dirtyFields.email ? data.email : undefined
    const name = dirtyFields.name ? data.name : undefined
    const location = dirtyFields.location ? data.location : undefined
    const otherInformation = dirtyFields.otherInformation ? data.otherInformation : undefined

    return {
      address,
      email,
      name,
      location,
      otherInformation,
    }
  }

  const valueStatus = data.status
  const variant = variantMap[valueStatus] || 'gray'

  useEffect(() => {
    status === 'blocked' && setModalOpen(true)
  }, [status])

  const handleLeavePage = () => {
    if (status === 'blocked') {
      proceed()
    }

    onEditExit()
    reset(defaultValues)
  }

  const handleKeepEditing = () => status === 'blocked' && blockerReset()

  return (
    <Form onSubmit={handleSubmit(data => onSubmit(getDirtyValues(data)))}>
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
            <PropertyIcon color="primary.light" fill="primary.light" />
          </Flex>
          <Flex
            direction="column"
            bgColor="white"
            p={6}
            pt={20}
            w="274px"
            h="full"
            borderRadius="lg"
            mt="-2.5rem"
            zIndex={1}
          >
            <Heading fontSize="sm" mb={2}>
              {t(PropertyEditLabels.NAME)}*
            </Heading>
            <Input
              id={PropertyEditFields.NAME}
              variant="outline"
              size="md"
              {...register('name')}
              touched={'name' in touchedFields}
              error={errors.name && errors.name.message}
            />
            <Heading fontSize="sm" mb={2} mt={5}>
              {t(PropertyEditLabels.STREET)}
            </Heading>
            <Input
              id={PropertyEditFields.STREET}
              variant="outline"
              size="md"
              {...register('address.street')}
              touched={touchedFields.address && 'street' in touchedFields.address}
              error={errors.address?.street && errors.address?.street.message}
            />
            <Heading fontSize="sm" mb={2} mt={5}>
              {t(PropertyEditLabels.ZIP_CODE)}
            </Heading>
            <Input
              id={PropertyEditFields.ZIP_CODE}
              variant="outline"
              size="md"
              {...register('address.zipCode')}
              touched={touchedFields.address && 'zipCode' in touchedFields.address}
              error={errors.address?.zipCode && errors.address?.zipCode.message}
            />
            <Heading fontSize="sm" mb={2} mt={5}>
              {t(PropertyEditLabels.CITY)}
            </Heading>
            <Input
              id={PropertyEditFields.CITY}
              variant="outline"
              size="md"
              {...register('address.city')}
              touched={touchedFields.address && 'city' in touchedFields.address}
              error={errors.address?.city && errors.address?.city.message}
            />
            <Tag mb={6} mt={4} variant={variant} width="auto" alignSelf="center">
              {formatLabel(valueStatus)}
            </Tag>
          </Flex>
        </Flex>
        <Box bgColor="white" py={9} px={7} w="full" borderRadius="lg" height="auto" flex="1">
          <Flex alignItems="center" justifyContent="space-between" mb={6}>
            <Heading color="brand.600" fontSize="md">
              {t('property_details.information')}
            </Heading>
            <Flex gap={2}>
              <ConfirmationModal
                isDirty={isDirty}
                isOpen={isModalOpen}
                onOpenChange={setModalOpen}
                onLeavePage={handleLeavePage}
                onKeepEditing={handleKeepEditing}
              />
              <Tooltip content={t('no_saved_changes')} placement="bottom" disabled={isDirty}>
                <Box>
                  <Button variant="solid" type="submit" size="sm" px={5} loading={isPending} disabled={!isDirty}>
                    {t('save')}
                  </Button>
                </Box>
              </Tooltip>
            </Flex>
          </Flex>
          <Separator orientation="horizontal" borderColor="blackAlpha.300" mb={6} />
          <Stack direction="row" gap={10}>
            <Flex direction="column" flex="1">
              <Heading fontSize="sm" mb={2}>
                {t(PropertyEditLabels.IDENTIFIER)}
              </Heading>
              <Input id={PropertyEditFields.IDENTIFIER} variant="outline" size="md" value={data.identifier} disabled />
              <Heading fontSize="sm" mb={2} mt={4}>
                {t(PropertyEditLabels.EMAIL)}
              </Heading>
              <Input
                id={PropertyEditFields.EMAIL}
                variant="outline"
                size="md"
                disabled={Boolean(data.tenant)}
                {...register('email')}
                touched={'email' in touchedFields}
                error={errors.email && errors.email.message}
              />
              <Heading fontSize="sm" mb={2} mt={4}>
                {t('administrator_of_property')}
              </Heading>
              <Text mb={4} textTransform="capitalize">
                {data.managedBy.toLocaleLowerCase()}
              </Text>
            </Flex>
            <Flex direction="column" flex="1">
              <Heading fontSize="sm" mb={2}>
                {t(PropertyEditLabels.LOCATION)}
              </Heading>
              <Input
                id={PropertyEditFields.LOCATION}
                variant="outline"
                size="md"
                {...register('location')}
                touched={'location' in touchedFields}
                error={errors.location && errors.location.message}
              />
              <Heading fontSize="sm" mb={2} mt={4}>
                {t(PropertyEditLabels.OTHER_INFORMATION)}
              </Heading>
              <Input
                id={PropertyEditFields.OTHER_INFORMATION}
                variant="outline"
                size="md"
                {...register('otherInformation')}
                touched={'otherInformation' in touchedFields}
                error={errors.otherInformation && errors.otherInformation.message}
              />
            </Flex>
          </Stack>
        </Box>
      </Stack>
    </Form>
  )
}
