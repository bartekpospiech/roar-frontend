import { Factory } from 'fishery'
import { loginStatusMock } from '@roar/mocks'

export type LoginState = 'INITIATING' | 'WAITING_PARING' | 'COMMUNICATING' | 'AUTHENTICATED' | 'ERROR'

class LoginStatusBodyFactory extends Factory<object> {
  state(state: LoginState) {
    return this.params({
      state,
    })
  }

  errorCodeAndMessage(code?: string, message?: string) {
    return this.params({
      error: {
        code,
        message,
      },
    })
  }
}

export const loginStatusFactory = LoginStatusBodyFactory.define(() => loginStatusMock)
