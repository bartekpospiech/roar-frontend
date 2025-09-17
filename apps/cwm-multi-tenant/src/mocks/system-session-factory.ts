import { Factory } from 'fishery'

import { systemSessionMock } from './constants'

type Permission = 'FULL' | 'VIEW' | 'LIST' | 'NONE'

class SystemSessionFactory extends Factory<object> {
  key(permission: Permission) {
    return this.params({
      permissions: {
        KEY: permission,
      },
    })
  }
}

export const systemSessionFactory = SystemSessionFactory.define(() => systemSessionMock)
