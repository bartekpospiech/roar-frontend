import i18n from '@roar/locales/src/i18n'

export const errorCodes = (code?: string) => {
  switch (code) {
    case 'CWM.0025':
      return {
        description: i18n.t('error_codes.incorrect_pin_description'),
      }
    case 'CWM.0026':
      return {
        description: i18n.t('error_codes.pin_blocked_description'),
      }
    case 'CWM.500':
      return {
        description: i18n.t('error_codes.server_error_description'),
      }
    default:
      return {
        description: i18n.t('error_codes.generic_error_description'),
      }
  }
}

export const getEditPropertyError = (code: number) => {
  switch (code) {
    case 409:
      return {
        description: i18n.t('editPropertyForm.error_409_description', { ns: 'properties' }),
      }
    case 412:
      return {
        description: i18n.t('editPropertyForm.error_412_description', { ns: 'properties' }),
      }
    case 422:
      return {
        description: i18n.t('editPropertyForm.error_422_description', { ns: 'properties' }),
      }
    default:
      return {
        description: i18n.t('generic_error_description', { ns: 'properties' }),
      }
  }
}

export const getActivateMobileManagerError = (code: number) => {
  switch (code) {
    case 409:
      return {
        description: i18n.t('activateMobileManager.error_409_description', { ns: 'properties' }),
      }
    default:
      return {
        description: i18n.t('generic_error_description', { ns: 'properties' }),
      }
  }
}

export const getDeactivateMobileManagerError = (code: number) => {
  switch (code) {
    case 409:
      return {
        description: i18n.t('deactivateMobileManager.error_409_description', { ns: 'properties' }),
      }
    default:
      return {
        description: i18n.t('generic_error_description', { ns: 'properties' }),
      }
  }
}

export const getEditKeyError = (code: number) => {
  switch (code) {
    case 404:
      return {
        description: i18n.t('edit_key_form.error_404_description', { ns: 'keys' }),
      }
    case 412:
      return {
        description: i18n.t('edit_key_form.error_412_description', { ns: 'keys' }),
      }
    case 428:
      return {
        description: i18n.t('edit_key_form.error_428_description', { ns: 'keys' }),
      }
    default:
      return {
        description: i18n.t('edit_key_form.generic_error_description', { ns: 'keys' }),
      }
  }
}

export const getReportKeyFoundError = (code: number) => {
  switch (code) {
    case 409:
      return {
        description: i18n.t('report_key_found.error_409_description', { ns: 'keys' }),
      }
    case 412:
      return {
        description: i18n.t('report_key_found.error_412_description', { ns: 'keys' }),
      }
    default:
      return {
        description: i18n.t('report_key_found.generic_error_description', { ns: 'keys' }),
      }
  }
}
