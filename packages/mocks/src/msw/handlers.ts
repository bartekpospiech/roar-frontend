import { http, HttpResponse } from 'msw'
import { keyholderFactory } from '../factories/keyholder-factory'
import { RequestMatcher } from './request-matcher'

export const handlers = [http.get(RequestMatcher.KEYHOLDER, () => HttpResponse.json(keyholderFactory.build()))]
