import { Factory } from 'fishery'

import { localPdBasicMock, localPdExtendedMock } from './constants'

class LocalPdFactory extends Factory<object> {
  basic() {
    return this.params({
      localPdBasicMock,
    })
  }
  noKeyInSlotOne() {
    return this.params({
      status: 'SUCCESS',
      key1: null,
      key2: localPdBasicMock?.key2,
    })
  }
  noKeyInSlotTwo() {
    return this.params({
      status: 'SUCCESS',
      key1: localPdBasicMock?.key1,
      key2: null,
    })
  }
  nokeyInBothSlots() {
    return this.params({
      status: 'SUCCESS',
      key1: null,
      key2: null,
    })
  }
  unknownKeyInSlotTwo() {
    return this.params({
      status: 'SUCCESS',
      key1: localPdBasicMock?.key1,
      key2: {
        status: 'UNKNOWN_KEY',
      },
    })
  }
  cKeyType() {
    return this.params({
      status: 'SUCCESS',
      key1: {
        status: 'SUCCESS',
        type: 'CKEY',
        marking: 'CKey-001',
        name: 'CKey',
        uuid: '4b7a9b14-a422-4adf-a319-4593348178b4',
      },
      key2: null,
    })
  }
  normalKeyType() {
    return this.params({
      status: 'SUCCESS',
      key1: {
        status: 'SUCCESS',
        type: 'NORMAL',
        marking: 'Normal-001',
        name: 'Normal Key',
        uuid: '4b7a9b14-a422-4adf-a319-4593348178b4',
      },
      key2: null,
    })
  }
  normalKeyTypeSlotTwo() {
    return this.params({
      status: 'SUCCESS',
      key1: localPdBasicMock?.key1,
      key2: {
        status: 'SUCCESS',
        type: 'NORMAL',
        marking: 'Normal-001',
        name: 'Normal Key',
        uuid: '4b7a9b14-a422-4adf-a319-4593348178b4',
      },
    })
  }
  quartzKeyType() {
    return this.params({
      status: 'SUCCESS',
      key1: {
        status: 'SUCCESS',
        type: 'QUARTZ',
        marking: 'Quartz-001',
        name: 'Quartz Key',
        uuid: '4b7a9b14-a422-4adf-a319-4593348178b4',
      },
      key2: null,
    })
  }
  dynamicKeyType() {
    return this.params({
      status: 'SUCCESS',
      key1: {
        status: 'SUCCESS',
        type: 'DYNAMIC',
        marking: 'Dynamic-001',
        name: 'Dynamic Key',
        uuid: '4b7a9b14-a422-4adf-a319-4593348178b4',
      },
      key2: null,
    })
  }
  unknownKeyType() {
    return this.params({
      status: 'SUCCESS',
      key1: {
        status: 'SUCCESS',
        type: 'UNKNOWN',
        marking: 'Unknown-001',
        name: 'Unknown Key',
      },
      key2: null,
    })
  }
  masterCKeyBluetoothType() {
    return this.params({
      status: 'SUCCESS',
      key1: {
        status: 'SUCCESS',
        type: 'MASTER_CKEY',
        marking: 'MasterCKey-001',
        name: 'MasterCKey',
        bluetoothSupported: true,
      },
      key2: null,
    })
  }
  cKeyBluetoothType() {
    return this.params({
      status: 'SUCCESS',
      key1: {
        status: 'SUCCESS',
        type: 'CKEY',
        marking: 'CKey-001',
        name: 'CKey',
        bluetoothSupported: true,
      },
      key2: null,
    })
  }
  subMasterKeyBluetoothType() {
    return this.params({
      status: 'SUCCESS',
      key1: {
        status: 'SUCCESS',
        type: 'SUBMASTER_CKEY',
        marking: 'SubMasterKey-001',
        name: 'SubMasterKey',
        bluetoothSupported: true,
      },
      key2: null,
    })
  }
  normalKeyBluetoothType() {
    return this.params({
      status: 'SUCCESS',
      key1: {
        status: 'SUCCESS',
        type: 'NORMAL',
        marking: 'Normal-001',
        name: 'Normal Key',
        bluetoothSupported: true,
      },
      key2: null,
    })
  }
  quartzKeyBluetoothType() {
    return this.params({
      status: 'SUCCESS',
      key1: {
        status: 'SUCCESS',
        type: 'QUARTZ',
        marking: 'Quartz-001',
        name: 'Quartz Key',
        bluetoothSupported: true,
      },
      key2: null,
    })
  }
  dynamicKeyBluetoothType() {
    return this.params({
      status: 'SUCCESS',
      key1: {
        status: 'SUCCESS',
        type: 'DYNAMIC',
        marking: 'Dynamic-001',
        name: 'Dynamic Key',
        bluetoothSupported: true,
      },
      key2: null,
    })
  }
}

class ExtendedLocalPdFactory extends Factory<object> {
  extended() {
    return this.params({
      localPdExtendedMock,
    })
  }
  noExtendedInfo() {
    return this.params({
      status: 'SUCCESS',
      key2: localPdExtendedMock?.key2,
    })
  }
  firmwareMismatch() {
    return this.params({
      status: 'SUCCESS',
      key2: localPdExtendedMock?.key2,
      batteryLevel: 'GOOD',
      timeInKey: '2025-10-04T23:58:20.000Z',
      firmwareVersion: '16.3.6123',
      expectedFirmwareVersion: '16.3.6124',
    })
  }
  noBatteryLevel() {
    return this.params({
      status: 'SUCCESS',
      key2: localPdExtendedMock?.key2,
      timeInKey: '2025-10-04T23:58:20.000Z',
      firmwareVersion: '16.3.6124',
      expectedFirmwareVersion: '16.3.6124',
      batteryLevel: null,
    })
  }
  batteryCritical() {
    return this.params({
      status: 'SUCCESS',
      key2: localPdExtendedMock?.key2,
      batteryLevel: 'CRITICAL',
      timeInKey: '2025-10-04T23:58:20.000Z',
      firmwareVersion: '16.3.6124',
      expectedFirmwareVersion: '16.3.6124',
    })
  }
  batteryLow() {
    return this.params({
      status: 'SUCCESS',
      key2: localPdExtendedMock?.key2,
      batteryLevel: 'LOW',
      timeInKey: '2025-10-04T23:58:20.000Z',
      firmwareVersion: '16.3.6124',
      expectedFirmwareVersion: '16.3.6124',
    })
  }
  batteryNormal() {
    return this.params({
      status: 'SUCCESS',
      key2: localPdExtendedMock?.key2,
      batteryLevel: 'NORMAL',
      timeInKey: '2025-10-04T23:58:20.000Z',
      firmwareVersion: '16.3.6124',
      expectedFirmwareVersion: '16.3.6124',
    })
  }
  batteryExcellent() {
    return this.params({
      status: 'SUCCESS',
      key2: localPdExtendedMock?.key2,
      batteryLevel: 'EXCELLENT',
      timeInKey: '2025-10-04T23:58:20.000Z',
      firmwareVersion: '16.3.6124',
      expectedFirmwareVersion: '16.3.6124',
    })
  }
}

export const extendedLocalPdFactory = ExtendedLocalPdFactory.define(() => localPdExtendedMock)
export const localPdFactory = LocalPdFactory.define(() => localPdBasicMock)
