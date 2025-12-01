import { CylinderDetails, type CylinderType, type CylinderStatus } from '@roar/api'

export const cylinderDetailsMock = {
  cylinderModel: 'Cylinder Model',
  lengthSideA: '12',
  lengthSideB: '13',
  lineNumber: null,
  location: 'Entrance',
  marking: 'property-cylinder-plug',
  name: 'property-cylinder',
  plugA: {
    domain: {
      name: 'tenant-admin-capabilities_LOCKS',
      uuid: '5b112827-258e-4290-91af-72f824eb7df4',
    },
    group: {
      name: 'tenant-admin-capabilities-cylinder-group',
      uuid: 'a1ae5a30-63a0-48ef-8d6a-b8378b9374a2',
    },
    pendingUpdates: [],
    timeZoneOffset: 0,
    type: 'ELECTRONIC' as CylinderType,
    firmware: '21.1.5',
  },
  status: 'IN_STOCK' as CylinderStatus,
} as CylinderDetails
