const CKEY_TYPES = ['CKEY', 'MASTER_CKEY', 'SUBMASTER_CKEY']

const hasKeyData = (key: unknown) => key && Object.keys(key).length !== 0
const isCkeyType = (keyType: string) => CKEY_TYPES.includes(keyType)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const isSuccessKey = (key: any) => key?.status === 'SUCCESS'
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const isUnknownKey = (key: any) => key?.status === 'UNKNOWN_KEY'

export { hasKeyData, isCkeyType, isSuccessKey, isUnknownKey }
