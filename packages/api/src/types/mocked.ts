export type Keyholder = {
  uuid: string
  identifier: string
  firstName: string
  lastName: string
  email?: string
  phone?: string
  company?: string
  department?: string
  location?: string
  street?: string
  zipCode?: string
  city?: string
  ldapEmployee: boolean
  connectPlusUser: boolean
  hasKeys: boolean
}

export type KeyholderResponse = Keyholder & { headers: { etag: string } }
