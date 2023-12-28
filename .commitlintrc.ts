import type { UserConfig } from '@commitlint/types'
import { RuleConfigSeverity } from '@commitlint/types'

const Configuration: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [RuleConfigSeverity.Error, 'always', ['feat', 'fix', 'docs', 'refactor', 'merge']],
    'subject-max-length': [RuleConfigSeverity.Error, 'always', 120],
  },
}

module.exports = Configuration
