import { CylinderDetails, CylinderStatus, type CylinderType } from '@roar/api'
import { Factory } from 'fishery'

import { cylinderDetailsMock } from '../constants'

class CylinderFactory extends Factory<CylinderDetails> {
  single() {
    return this.params({
      ...cylinderDetailsMock,
    })
  }
  double() {
    return this.params({
      plugB: {
        type: 'ELECTRONIC',
      },
      lengthSideB: '',
    })
  }
  location(location: string | null) {
    return this.params({
      location,
    })
  }
  name(name: string) {
    return this.params({
      name,
    })
  }
  model(cylinderModel: string | null) {
    return this.params({
      cylinderModel,
    })
  }
  marking(marking: string) {
    return this.params({
      marking,
    })
  }
  status(status: CylinderStatus) {
    return this.params({
      status: status as CylinderStatus,
    })
  }
  lengthSideA(lengthSideA: string) {
    return this.params({
      lengthSideA,
    })
  }
  lengthSideB(lengthSideB: string) {
    return this.params({
      lengthSideB,
    })
  }
  plugA(type: CylinderType, domainName?: string, groupName?: string, firmware?: string) {
    const plugA = {
      domain: {
        name: domainName,
        uuid: crypto.randomUUID(),
      },
      type: type as CylinderType,
      group: {
        name: groupName,
        uuid: crypto.randomUUID(),
      },
      firmware,
    }
    return this.params({
      plugA,
    })
  }
  plugB(type: CylinderType, domainName?: string, groupName?: string, firmware?: string) {
    const plugB = {
      domain: {
        name: domainName,
        uuid: crypto.randomUUID(),
      },
      type: type as CylinderType,
      group: {
        name: groupName,
        uuid: crypto.randomUUID(),
      },
      firmware,
    }
    return this.params({
      plugB,
    })
  }
}
export const cylinderFactory = CylinderFactory.define(() => cylinderDetailsMock)
