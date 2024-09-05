import { object, string } from 'zod'

export enum ResetPinPukFormInputs {
  PUK = 'puk',
  NEW_PIN = 'newPin',
  NEW_PIN_CONFIRMATION = 'confirmPin',
}

export enum ResetPinPukFormLabels {
  PUK = 'PUK',
  NEW_PIN = 'forms.new_PIN',
  NEW_PIN_CONFIRMATION = 'forms.confirm_new_PIN',
}

export const ResetPinPukFormValidationSchema = object({
  [ResetPinPukFormInputs.PUK]: string().length(12, 'forms.PUK_length_required'),
  [ResetPinPukFormInputs.NEW_PIN]: string().length(6, 'forms.new_PIN_length_required'),
  [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]: string(),
}).refine(async data => data[ResetPinPukFormInputs.NEW_PIN] === data[ResetPinPukFormInputs.NEW_PIN_CONFIRMATION], {
  message: 'forms.new_PIN_and_confirmation_PIN_must_match',
  path: [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION],
})
