import { object, string } from 'zod'

export enum ResetPinFormInputs {
  PIN = 'pin',
  NEW_PIN = 'newPin',
  NEW_PIN_CONFIRMATION = 'confirmPin',
}

export enum ResetPinFormLabels {
  PIN = 'forms.PIN',
  NEW_PIN = 'forms.new_PIN',
  NEW_PIN_CONFIRMATION = 'forms.confirm_new_PIN',
}

export const ResetPinFormValidationSchema = object({
  [ResetPinFormInputs.PIN]: string().length(6, 'forms.PIN_length_required'),
  [ResetPinFormInputs.NEW_PIN]: string().length(6, 'forms.new_PIN_length_required'),
  [ResetPinFormInputs.NEW_PIN_CONFIRMATION]: string(),
})
  .refine(async data => data[ResetPinFormInputs.NEW_PIN] === data[ResetPinFormInputs.NEW_PIN_CONFIRMATION], {
    message: 'forms.new_PIN_and_confirmation_PIN_must_match',
    path: [ResetPinFormInputs.NEW_PIN_CONFIRMATION],
  })
  .refine(async data => data[ResetPinFormInputs.PIN] !== data[ResetPinFormInputs.NEW_PIN], {
    message: 'forms.new_PIN_different_from_old',
    path: [ResetPinFormInputs.NEW_PIN],
  })
