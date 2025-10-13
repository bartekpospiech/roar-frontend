import { useTranslation } from '@roar/locales'
import { z } from 'zod'

export const usePropertyInformationSchema = () => {
  const { t } = useTranslation('properties')

  const propertyInformationSchema = z.object({
    email: z.union([
      z.literal(''),
      z
        .string()
        .trim()
        .email(t('editPropertyForm.invalid_email_error'))
        .max(100, t('editPropertyForm.max_string_error', { amount: 100 }))
        .optional(),
    ]),
    name: z
      .string()
      .trim()
      .min(1, t('editPropertyForm.name_required_error'))
      .max(49, t('editPropertyForm.max_string_error', { amount: 49 }))
      .optional(),
    location: z
      .string()
      .trim()
      .max(100, t('editPropertyForm.max_string_error', { amount: 100 }))
      .optional(),
    otherInformation: z
      .string()
      .trim()
      .max(100, t('editPropertyForm.max_string_error', { amount: 100 }))
      .optional(),
    rooms: z
      .string()
      .trim()
      .max(100, t('editPropertyForm.max_string_error', { amount: 100 }))
      .optional(),
    address: z
      .object({
        street: z
          .string()
          .trim()
          .max(100, t('editPropertyForm.max_string_error', { amount: 100 }))
          .optional(),
        zipCode: z
          .string()
          .trim()
          .max(100, t('editPropertyForm.max_string_error', { amount: 100 }))
          .optional(),
        city: z
          .string()
          .trim()
          .max(100, t('editPropertyForm.max_string_error', { amount: 100 }))
          .optional(),
      })
      .optional(),
  })

  return { propertyInformationSchema }
}
