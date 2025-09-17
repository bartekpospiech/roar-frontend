import { Factory } from 'fishery'

import { keyDetailsMock } from './constants/index.js'

class KeyDetailsFactory extends Factory<object> {
  dynamic() {
    return this.params({
      type: 'DYNAMIC',
      bluetoothSupported: false,
    })
  }
  connect() {
    return this.params({
      type: 'DYNAMIC',
      bluetoothSupported: true,
    })
  }
  managedByAdmin() {
    return this.params({
      assignedTo: {
        uuid: '9cc5c71a-6539-46b9-8a55-c9669e09fe58',
        displayName: 'P.1',
        managedBy: 'ADMIN',
        type: 'PROPERTY',
      },
      status: 'HANDED_OUT',
    })
  }
  managedByTenant() {
    return this.params({
      assignedTo: {
        uuid: '9cc5c71a-6539-46b9-8a55-c9669e09fe58',
        displayName: null!,
        managedBy: 'TENANT',
        type: 'PROPERTY',
      },
      status: 'HANDED_OUT',
    })
  }
  assignedToEmployee() {
    return this.params({
      assignedTo: {
        uuid: '34baf543-6654-44b9-8945-f40f3843567e',
        displayName: 'Foo Bar',
        type: 'EMPLOYEE',
      },
      status: 'HANDED_OUT',
    })
  }
  inStock() {
    return this.params({
      assignedTo: null!,
      status: 'IN_STOCK',
    })
  }
  broken() {
    return this.params({
      assignedTo: null!,
      status: 'BROKEN',
    })
  }
  lost() {
    return this.params({
      assignedTo: null!,
      status: 'LOST',
    })
  }
}

export const keyDetailsFactory = KeyDetailsFactory.define(() => keyDetailsMock)
