export interface InteractionRequestDataHolder {
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  interactionRequestDataHolder: string
}

export interface LoginInitRequest {
  /**
   * @minLength 6
   * @maxLength 6
   */
  pin: string
}

export type LoginState = 'INITIATING' | 'WAITING_PARING' | 'COMMUNICATING' | 'AUTHENTICATED' | 'ERROR'

export interface LoginStatusResponse {
  accessToken: string | null
  cliqConnectClientId: string | null
  refreshToken: string | null
  state: LoginState
}
