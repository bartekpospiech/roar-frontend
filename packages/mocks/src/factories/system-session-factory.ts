import { Factory } from 'fishery'

import { systemSessionMock } from '../constants'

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
  employee(permission: Permission) {
    return this.params({
      permissions: {
        EMPLOYEE: permission,
      },
    })
  }
  keyholderDeactivation(permission: 'FULL' | 'NONE') {
    return this.params({
      permissions: {
        KEY_HOLDER_DEACTIVATION: permission,
      },
    })
  }
  handInHandOut(permission: 'FULL' | 'NONE') {
    return this.params({
      permissions: {
        HAND_IN_HAND_OUT: permission,
      },
    })
  }
}

export const systemSessionFactory = SystemSessionFactory.define(() => systemSessionMock)
