export const badPinResponse = {
  error: {
    code: 'CWM.03.014',
    message: 'Incorrect PIN. Note that the c-key will be locked after 5 incorrect attempts.',
  },
  state: 'ERROR',
}

export const loginInitMock = { interactionRequestId: '5c588190-7f55-4737-b219-2648ac44e944' }

export const loginStatusMock = { state: 'AUTHENTICATED' }
