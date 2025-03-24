import { useTranslation } from '@roar/locales'
import { z } from 'zod'

export const useKeyEditSchema = () => {
  const { t } = useTranslation('keys')

  const keyEditSchema = z.object({
    name: z.string().trim().min(1, t('edit_key_form.min_string_error')).max(100, t('edit_key_form.max_string_error')),
  })

  return { keyEditSchema }
}
