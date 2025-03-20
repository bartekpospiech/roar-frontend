import { useTranslation } from '@roar/locales'
import { z } from 'zod'

export const usePropertyInformationSchema = () => {
  const { t } = useTranslation('properties')

  const propertyInformationSchema = z.object({
    email: z.union([
      z.literal(''),
      z
        .string()
        .email(t('editPropertyForm.invalid_email_error'))
        .max(100, t('editPropertyForm.max_string_error'))
        .optional(),
    ]),
    location: z.string().max(100, t('editPropertyForm.max_string_error')).optional(),
    otherInformation: z.string().max(100, t('editPropertyForm.max_string_error')).optional(),
    rooms: z.string().max(100, t('editPropertyForm.max_string_error')).optional(),
    address: z
      .object({
        street: z.string().max(100, t('editPropertyForm.max_string_error')).optional(),
        zipCode: z.string().max(100, t('editPropertyForm.max_string_error')).optional(),
        city: z.string().max(100, t('editPropertyForm.max_string_error')).optional(),
      })
      .optional(),
  })

  return { propertyInformationSchema }
}
