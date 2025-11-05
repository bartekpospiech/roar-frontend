import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'
import { KeyholderScenario, keyholderScenarios } from './scenarios'

const isKeyholderView = () => window.location.pathname.includes('/landlord/keyholders')

const getRuntimeScenario = () => {
  const scenarioName = new URLSearchParams(window.location.search).get('scenario')
  if (isKeyholderView()) {
    return keyholderScenarios[scenarioName as KeyholderScenario] || []
  }
  return []
}
export const worker = setupWorker(...getRuntimeScenario(), ...handlers)
