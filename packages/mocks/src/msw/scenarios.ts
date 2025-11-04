import { http, HttpResponse } from 'msw'
import { RequestMatcher } from './request-matcher'
import { keyholderFactory, systemSessionFactory } from '../factories'

export const keyholderScenarios = {
  connectPlus: [
    http.get(RequestMatcher.KEYHOLDER, () => HttpResponse.json(keyholderFactory.connectPlusUser(true).build())),
  ],
  ldap: [http.get(RequestMatcher.KEYHOLDER, () => HttpResponse.json(keyholderFactory.ldapEmployee(true).build()))],
  connectPlusWithLdap: [
    http.get(RequestMatcher.KEYHOLDER, () =>
      HttpResponse.json(keyholderFactory.ldapEmployee(true).connectPlusUser(true).build())
    ),
  ],
  hasKeys: [http.get(RequestMatcher.KEYHOLDER, () => HttpResponse.json(keyholderFactory.hasKeys(true).build()))],
  onlyRequired: [
    http.get(RequestMatcher.KEYHOLDER, () => HttpResponse.json(keyholderFactory.onlyRequiredFields().build())),
  ],
  employeeView: [
    http.get(RequestMatcher.SESSION, () =>
      HttpResponse.json(systemSessionFactory.employee('VIEW').keyholderDeactivation('NONE').build())
    ),
  ],
  cannotDeactivate: [
    http.get(RequestMatcher.SESSION, () =>
      HttpResponse.json(systemSessionFactory.employee('FULL').keyholderDeactivation('NONE').build())
    ),
  ],
  cannotHandOut: [
    http.get(RequestMatcher.SESSION, () =>
      HttpResponse.json(systemSessionFactory.employee('FULL').handInHandOut('NONE').build())
    ),
  ],
}

export type KeyholderScenario = keyof typeof keyholderScenarios
