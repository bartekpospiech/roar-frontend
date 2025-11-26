import { KeyUpdate } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Flex, Heading, Input } from '@roar/ui'
import { FieldErrors, UseFormRegister } from 'react-hook-form'

import { KeyEditFields } from './key-edit.enum'

type KeyEditFormProps = {
  errors: FieldErrors<KeyUpdate>
  register: UseFormRegister<KeyUpdate>
  touchedFields: { name?: boolean }
}

export const KeyEditForm = ({ errors, register, touchedFields }: KeyEditFormProps) => {
  const { t } = useTranslation()
  return (
    <Flex direction="column" alignItems="flex-start" py={3}>
      <Heading fontSize="sm" mb={2}>
        {t(KeyEditFields.NAME)}*
      </Heading>
      <Input
        id="name"
        variant="outline"
        size="md"
        {...register('name')}
        touched={'name' in touchedFields}
        error={errors.name && errors.name.message}
        data-testid="key-edit-name-input"
      />
    </Flex>
  )
}
