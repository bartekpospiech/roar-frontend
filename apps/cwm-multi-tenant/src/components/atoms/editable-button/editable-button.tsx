import { useTranslation } from '@roar/locales'
import { Editable, EditableInput, EditablePreview, Flex, Text } from '@roar/ui'
import { Button } from '@roar/ui-v2'

type EditableButtonProps = {
  title: string
  defaultValue: string
  icon: JSX.Element
}

export const EditableButton = ({ title, icon, defaultValue }: EditableButtonProps): JSX.Element => {
  const { t } = useTranslation()
  return (
    <Flex gap={4} mb={6} align="center">
      <Text fontSize="sm" fontWeight="semibold">
        {title}
      </Text>
      <Editable defaultValue={defaultValue} fontSize="sm" w={36} borderRadius="sm" display="flex" alignItems="center">
        <EditablePreview w={36} noOfLines={1} as="i" />
        <EditableInput border="solid 1px" borderColor="blackAlpha.700" h={10} />
      </Editable>
      <Button size="md">
        {t('change')} {icon}
      </Button>
    </Flex>
  )
}
