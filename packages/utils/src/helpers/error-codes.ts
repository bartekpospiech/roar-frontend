import i18n from '@roar/locales/src/i18n'

export const errorCodes = (code?: string) => {
  switch (code) {
    case 'CWM.03.014':
      return {
        description: i18n.t('error_codes.incorrect_pin'),
      }
    case 'CWM.03.015':
      return {
        description: i18n.t('error_codes.pin_blocked'),
      }
    default:
      return {
        description: i18n.t('error_codes.generic_error'),
      }
  }
}

export const getEditPropertyError = (code: number) => {
  switch (code) {
    case 409:
      return {
        description: i18n.t('editPropertyForm.error_409_description'),
      }
    case 412:
      return {
        description: i18n.t('editPropertyForm.error_412_description'),
      }
    case 422:
      return {
        description: i18n.t('editPropertyForm.error_422_description'),
      }
    default:
      return {
        description: i18n.t('generic_error_description'),
      }
  }
}

export const getActivateMobileManagerError = () => {
  return {
    description: i18n.t('generic_error_description'),
  }
}

export const getDeactivateMobileManagerError = (code: number) => {
  switch (code) {
    case 409:
      return {
        description: i18n.t('deactivateMobileManager.error_409_description'),
      }
    default:
      return {
        description: i18n.t('generic_error_description'),
      }
  }
}

export const getEditKeyError = (code: number) => {
  switch (code) {
    case 404:
      return {
        description: i18n.t('edit_key_form.error_404_description'),
      }
    case 412:
      return {
        description: i18n.t('edit_key_form.error_412_description'),
      }
    case 428:
      return {
        description: i18n.t('edit_key_form.error_428_description'),
      }
    default:
      return {
        description: i18n.t('edit_key_form.generic_error_description'),
      }
  }
}

export const getReportKeyFoundError = (code: number) => {
  switch (code) {
    case 409:
      return {
        description: i18n.t('report_key_found.error_409_description'),
      }
    case 412:
      return {
        description: i18n.t('report_key_found.error_412_description'),
      }
    default:
      return {
        description: i18n.t('report_key_found.generic_error_description'),
      }
  }
}

export const getReportKeyBrokenError = (code: number) => {
  switch (code) {
    case 404:
      return {
        description: i18n.t('report_key_broken.cannot_report_as_broken'),
      }
    case 412:
      return {
        description: i18n.t('report_key_broken.error_412_description'),
      }
    default:
      return {
        description: i18n.t('report_key_broken.generic_error_description'),
      }
  }
}

export const getEditCylinderError = (code: number) => {
  switch (code) {
    case 404:
      return {
        description: i18n.t('edit_cylinder_form.error_404_description'),
      }
    case 412:
      return {
        description: i18n.t('edit_cylinder_form.error_412_description'),
      }
    case 428:
      return {
        description: i18n.t('edit_cylinder_form.error_428_description'),
      }
    default:
      return {
        description: i18n.t('edit_cylinder_form.generic_error_description'),
      }
  }
}
