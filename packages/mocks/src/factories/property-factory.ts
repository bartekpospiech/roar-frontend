import { Factory } from 'fishery'

import { propertyDetailsMock } from '../constants'

class PropertyFactory extends Factory<object> {
  email(email: string | null) {
    return this.params({
      email,
    })
  }
  appUserActivated(uuid: string) {
    return this.params({
      emailUnique: true,
      tenant: {
        uuid,
      },
    })
  }
  appUserNotActivated() {
    return this.params({
      emailUnique: true,
      tenant: null,
    })
  }
  inStock() {
    return this.params({
      status: 'IN_STOCK',
    })
  }
  emailAlreadyInUse() {
    return this.params({
      emailUnique: false,
    })
  }
}

export const propertyFactory = PropertyFactory.define(() => propertyDetailsMock)
