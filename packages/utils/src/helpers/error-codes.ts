import i18n from '@roar/locales/src/i18n'

export const errorCodes = (code?: string) => {
  switch (code) {
    case 'CWM.0025':
      return {
        title: i18n.t('error_codes.incorrect_pin'),
        description: i18n.t('error_codes.incorrect_pin_description'),
      }
    case 'CWM.0026':
      return {
        title: i18n.t('error_codes.pin_blocked'),
        description: i18n.t('error_codes.pin_blocked_description'),
      }
    case 'CWM.500':
      return {
        title: i18n.t('error_codes.server_error'),
        description: i18n.t('error_codes.server_error_description'),
      }
    default:
      return {
        title: 'Error',
        description: 'An error occurred. Please try again.',
      }
  }
}

export const getEditPropertyError = (code: number) => {
  switch (code) {
    case 409:
      return {
        title: i18n.t('editPropertyForm.generic_error_title', { ns: 'properties' }),
        description: i18n.t('editPropertyForm.error_409_description', { ns: 'properties' }),
      }
    case 412:
      return {
        title: i18n.t('editPropertyForm.generic_error_title', { ns: 'properties' }),
        description: i18n.t('editPropertyForm.error_412_description', { ns: 'properties' }),
      }
    case 422:
      return {
        title: i18n.t('editPropertyForm.generic_error_title', { ns: 'properties' }),
        description: i18n.t('editPropertyForm.error_422_description', { ns: 'properties' }),
      }
    default:
      return {
        title: i18n.t('editPropertyForm.generic_error_title', { ns: 'properties' }),
        description: i18n.t('editPropertyForm.generic_error_description', { ns: 'properties' }),
      }
  }
}
