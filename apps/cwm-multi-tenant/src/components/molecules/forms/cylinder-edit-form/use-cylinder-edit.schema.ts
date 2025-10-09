import { useTranslation } from '@roar/locales'
import { z } from 'zod'

export const useCylinderInformationSchema = () => {
  const { t } = useTranslation('cylinders')

  const cylinderInformationSchema = z.object({
    location: z.string().trim().max(255, t('edit_cylinder_form.max_string_error')).optional(),
    name: z
      .string()
      .trim()
      .min(1, t('edit_cylinder_form.min_string_error'))
      .max(100, t('edit_cylinder_form.max_100_string_error'))
      .optional(),
    lengthSideA: z.string().trim().max(255, t('edit_cylinder_form.max_string_error')).optional(),
    lengthSideB: z.string().trim().max(255, t('edit_cylinder_form.max_string_error')).optional(),
  })

  return { cylinderInformationSchema }
}
