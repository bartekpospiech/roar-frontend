import { Factory } from 'fishery'

import { cylinderDetailsMock } from './constants/index.js'

class CylinderFactory extends Factory<object> {
  single() {
    return this.params({
      cylinderDetailsMock,
    })
  }
  double() {
    return this.params({
      plugB: {
        type: 'ELECTRONIC',
        lengthSideB: '120',
      },
      lengthSideB: '',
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
  location(location: string) {
    return this.params({
      location,
    })
  }
  name(name: string) {
    return this.params({
      name,
    })
  }
}

export const cylinderFactory = CylinderFactory.define(() => cylinderDetailsMock)
