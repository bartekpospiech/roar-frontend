import { object, string } from 'zod'

export enum ResetPinFormInputs {
  PIN = 'pin',
  NEW_PIN = 'newPin',
  NEW_PIN_CONFIRMATION = 'confirmPin',
}

export enum ResetPinFormLabels {
  PIN = 'PIN',
  NEW_PIN = 'New PIN',
  NEW_PIN_CONFIRMATION = 'Confirm new PIN',
}

export const ResetPinFormValidationSchema = object({
  [ResetPinFormInputs.PIN]: string().length(6, 'PIN must be 6 characters long'),
  [ResetPinFormInputs.NEW_PIN]: string().length(6, 'New PIN must be 6 characters long'),
  [ResetPinFormInputs.NEW_PIN_CONFIRMATION]: string().length(6, 'New PIN confirmation must be 6 characters long'),
})
  .refine(async data => data[ResetPinFormInputs.NEW_PIN] === data[ResetPinFormInputs.NEW_PIN_CONFIRMATION], {
    message: 'New PIN and confirmation must match',
    path: [ResetPinFormInputs.NEW_PIN_CONFIRMATION],
  })
  .refine(async data => data[ResetPinFormInputs.PIN] !== data[ResetPinFormInputs.NEW_PIN], {
    message: 'New PIN must be different from the old one',
    path: [ResetPinFormInputs.NEW_PIN],
  })
