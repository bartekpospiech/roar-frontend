import { Factory } from 'fishery'

import { keyholderMock } from '../constants'

class KeyholderFactory extends Factory<object> {
  ldapEmployee(ldapEmployee: boolean) {
    return this.params({ ldapEmployee })
  }
  connectPlusUser(connectPlusUser: boolean) {
    return this.params({ connectPlusUser })
  }
  hasKeys(hasKeys: boolean) {
    return this.params({ hasKeys })
  }
  uuid(uuid: string) {
    return this.params({ uuid })
  }
  onlyRequiredFields() {
    return this.params({
      email: '',
      phone: '',
      company: '',
      department: '',
      location: '',
      street: '',
      zipCode: '',
      city: '',
    })
  }
}

export const keyholderFactory = KeyholderFactory.define(() => keyholderMock)
