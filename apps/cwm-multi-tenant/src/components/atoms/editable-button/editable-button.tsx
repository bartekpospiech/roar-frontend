import { useTranslation } from '@roar/locales'
import { Button, EditableInput, EditablePreview, EditableRoot, Flex, Text } from '@roar/ui'

type EditableButtonProps = {
  title: string
  defaultValue: string
  icon: React.JSX.Element
}

export const EditableButton = ({ title, icon, defaultValue }: EditableButtonProps): React.JSX.Element => {
  const { t } = useTranslation()
  return (
    <Flex gap={4} mb={6} align="center">
      <Text fontSize="sm" fontWeight="semibold">
        {title}
      </Text>
      <EditableRoot defaultValue={defaultValue} fontSize="sm" w={36}>
        <EditablePreview width={36} />
        <EditableInput h={10} />
      </EditableRoot>
      <Button size="md">
        {t('change')} {icon}
      </Button>
    </Flex>
  )
}
