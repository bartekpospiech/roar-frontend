import { Factory } from 'fishery'

import { systemSessionMock } from './constants/index.js'

type Permission = 'FULL' | 'VIEW' | 'LIST' | 'NONE'

class SystemSessionFactory extends Factory<object> {
  key(permission: Permission) {
    return this.params({
      permissions: {
        KEY: permission,
      },
    })
  }
  visitor(permission: Permission) {
    return this.params({
      permissions: {
        VISITOR: permission,
      },
    })
  }
  cylinder(permission: Permission) {
    return this.params({
      permissions: {
        CYLINDER: permission,
      },
    })
  }
}

export const systemSessionFactory = SystemSessionFactory.define(() => systemSessionMock)
