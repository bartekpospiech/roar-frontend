import { object, string } from 'zod'

export enum ResetPinPukFormInputs {
  PUK = 'puk',
  NEW_PIN = 'newPin',
  NEW_PIN_CONFIRMATION = 'confirmPin',
}

export enum ResetPinPukFormLabels {
  PUK = 'PUK',
  NEW_PIN = 'New PIN',
  NEW_PIN_CONFIRMATION = 'Confirm new PIN',
}

export const ResetPinPukFormValidationSchema = object({
  [ResetPinPukFormInputs.PUK]: string().length(12, 'PUK must be 12 characters long'),
  [ResetPinPukFormInputs.NEW_PIN]: string().length(6, 'New PIN must be 6 characters long'),
  [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION]: string().length(6, 'New PIN confirmation must be 6 characters long'),
}).refine(async data => data[ResetPinPukFormInputs.NEW_PIN] === data[ResetPinPukFormInputs.NEW_PIN_CONFIRMATION], {
  message: 'New PIN and confirmation PIN must match',
  path: [ResetPinPukFormInputs.NEW_PIN_CONFIRMATION],
})
