export interface Address {
  /**
   * @minLength 0
   * @maxLength 100
   */
  city?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  street?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  zipCode?: string
}

export interface AdministratorSession {
  /** Primary information about currently logged in administrator. */
  administrator: LoggedInAdministrator
  permissions: Permissions
}

export interface AfterRemoteUpdateNotificationSettings {
  enabled: boolean
  includeMechanicalCylinders: boolean
}

export type Assigned = 'VISITOR' | 'EMPLOYEE' | 'UNASSIGNED'

export type AssignedTo = AssignedToProperty | AssignedToPerson

export interface AssignedToPerson {
  /**
   * @minLength 0
   * @maxLength 255
   */
  displayName?: string
  type?: KeyHolderType
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  uuid?: string
}

export type AssignedToProperty = AssignedToPerson & {
  managedBy?: PropertyManagedBy
}

export interface BasicKey {
  assignedTo: AssignedTo
  /**
   * @minLength 0
   * @maxLength 255
   */
  marking: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  name: string
  /**
   * @minLength 0
   * @maxLength 255
   */
  secondMarking: string
  status: Status
  type: KeyType
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  uuid: string
}

export type CLIQConnectKey = 'CLIQ_CONNECT_KEY' | 'NON_CLIQ_CONNECT_KEY'

export type CLIQKey = BasicKey & {
  /** @default false */
  bluetoothSupported?: boolean
  /**
   * @pattern ^([0-9]+\.[0-9]+\.[0-9]+)$
   * @example "16.3.3"
   */
  firmwareVersion?: string
  pendingUpdates?: KeyPendingUpdates[]
}

export interface CertificateDescription {
  /** @format date-time */
  notAfterDateTime: string
  /** @format date-time */
  notBeforeDateTime: string
  status: 'VALID' | 'NOT_VALID_YET' | 'EXPIRED' | 'MISSING' | 'PARSE_ERROR'
  /**
   * @minLength 1
   * @example "O=ASSA ABLOY AB, OU=ASSA ABLOY Japan, CN=CLIQ ASSA ABLOY Japan CA"
   */
  subject: string
}

/** @example {"firstName":"Jan","lastName":"Kowalski","domainUuid":"376fa87a-b9b8-4b06-b122-11887f35fb51","identifier":"jankowalski","email":"jan.kowalski@example.com","phone":"+48123456789","title":"Mr.","organisation":"Sample Company","department":"Electrical Infrastructure Department","street":"Aleja Słowackiego","zipCode":"11-111","language":"Polish","region":"Powiat Krakowski","job":"Receptionist","city":"Kraków","state":"Małopolska","country":"Poland","companyAddress":"Aleja Słowackiego","location":"Aleja Mickiewicza","mobilePhone":"+48987654321","gmdText":"Some text"} */
export interface CreateEmployeeRequest {
  /**
   * @minLength 0
   * @maxLength 100
   */
  city?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  companyAddress?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  country?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  department?: string
  /**
   * Domain in which the Employee should be created. Set to MKS's initial Domain if not provided.
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  domainUuid?: string
  /**
   * @format email
   * @minLength 0
   * @maxLength 100
   */
  email?: string
  /**
   * @minLength 1
   * @maxLength 49
   */
  firstName: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  gmdText?: string
  /**
   * @minLength 1
   * @maxLength 256
   */
  identifier?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  job?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  language?: string
  /**
   * @minLength 1
   * @maxLength 49
   */
  lastName: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  location?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  mobilePhone?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  organisation?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  phone?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  region?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  state?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  street?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  title?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  zipCode?: string
}

/** @example {"firstName":"Jan","lastName":"Kowalski","domainUuid":"376fa87a-b9b8-4b06-b122-11887f35fb51","identifier":"jankowalski","email":"jan.kowalski@example.com","phone":"+48123456789","title":"Mr.","organisation":"Sample Company","department":"Electrical Infrastructure Department","street":"Aleja Słowackiego","zipCode":"11-111","language":"Polish","region":"Powiat Krakowski","job":"Receptionist","city":"Kraków","state":"Małopolska","country":"Poland","companyAddress":"Aleja Słowackiego","location":"Aleja Mickiewicza","mobilePhone":"+48987654321"} */
export interface CreateVisitorRequest {
  /**
   * @minLength 0
   * @maxLength 100
   */
  city?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  companyAddress?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  country?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  department?: string
  /**
   * Domain in which the Visitor should be created. Set to MKS's initial Domain if not provided.
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  domainUuid?: string
  /**
   * @format email
   * @minLength 0
   * @maxLength 100
   */
  email?: string
  /**
   * @minLength 1
   * @maxLength 49
   */
  firstName: string
  /**
   * @minLength 1
   * @maxLength 256
   */
  identifier?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  job?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  language?: string
  /**
   * @minLength 1
   * @maxLength 49
   */
  lastName: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  location?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  mobilePhone?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  organisation?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  phone?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  region?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  state?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  street?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  title?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  zipCode?: string
}

/** Cylinder */
export interface Cylinder {
  /**
   * @minLength 0
   * @maxLength 255
   */
  cylinderModel: string | null
  lengthSideA: number | null
  lengthSideB: number | null
  lineNumber: number | null
  /**
   * @minLength 0
   * @maxLength 255
   */
  location: string | null
  /**
   * @minLength 1
   * @maxLength 255
   */
  marking: string
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string
  plugA: MechanicalPlug | ElectronicPlug
  plugB?: MechanicalPlug | ElectronicPlug
  status: CylinderStatus
}

export type CylinderDetails = Cylinder

export interface CylinderGroup {
  /**
   * @minLength 0
   * @maxLength 255
   */
  name?: string
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  uuid?: string
}

/** Represents a cylinder plug job type */
export type CylinderPlugJobType =
  | 'REPROGRAMMING'
  | 'LOST_KEY_PROGRAMMING'
  | 'READ_AUDIT_TRAIL'
  | 'CYLINDER_AUTHORISATION_UPDATE CYLINDER_GROUP_CHANGE'
  | 'CYLINDER_OFFSET_UPDATE'
  | 'CYLINDER_AUDIT_TRAIL_ENABLE'
  | 'CYLINDER_AUDIT_TRAIL_DISABLE'

/** Information about pending cylinder plug updates */
export interface CylinderPlugPendingUpdates {
  /** Represents state of a job */
  status?: PendingUpdatesJobStatus
  /** Represents a cylinder plug job type */
  type?: CylinderPlugJobType
}

export interface CylinderResult {
  /** @default false */
  doubleCylinder: boolean
  /**
   * @minLength 1
   * @maxLength 100
   */
  group: string
  /**
   * @minLength 0
   * @maxLength 255
   */
  location: string
  /**
   * @minLength 1
   * @maxLength 255
   */
  marking: string
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string
  pendingUpdate: JobStatus
  status: CylinderStatus
  typeSideA: CylinderType
  typeSideB: CylinderType
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  uuid: string
}

export type CylinderStatus = 'IN_STOCK' | 'INSTALLED' | 'BROKEN'

export type CylinderType = 'ELECTRONIC' | 'MECHANICAL'

export interface Domain {
  /**
   * @minLength 0
   * @maxLength 255
   */
  name?: string
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  uuid?: string
}

export type DynamicKey = CLIQKey & {
  /**
   * @min 0
   * @default 0
   */
  currentLoalSize?: number
  /**
   * @min 0
   * @default null
   */
  maxLoalSize?: number
}

/** Electronic Plug */
export interface ElectronicPlug {
  domain: Domain
  firmware: string
  group: CylinderGroup
  pendingUpdates: CylinderPlugPendingUpdates[]
  /** Null means that a cylinder does not support this functionality */
  timeZoneOffset: number | null
  type: 'ELECTRONIC'
}

/** @example {"uuid":"ac6df71d-cce2-4c55-895b-cb91bc2e6db1","version":12,"firstName":"Jan","lastName":"Kowalski","domainUuid":"376fa87a-b9b8-4b06-b122-11887f35fb51","identifier":"jankowalski","connectPlusUser":true,"source":"CWM","email":"jan.kowalski@example.com","phone":"+48123456789","title":"Mr.","organisation":"Sample Company","department":"Electrical Infrastructure Department","street":"Aleja Słowackiego","zipCode":"11-111","language":"Polish","region":"Powiat Krakowski","job":"Receptionist","city":"Kraków","state":"Małopolska","country":"Poland","companyAddress":"Aleja Słowackiego","location":"Aleja Mickiewicza","mobilePhone":"+48987654321","gmdText":"Some text"} */
export interface Employee {
  /**
   * @minLength 0
   * @maxLength 100
   */
  city?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  companyAddress?: string
  connectPlusUser?: boolean
  /**
   * @minLength 0
   * @maxLength 100
   */
  country?: string
  /** @default false */
  deactivated?: boolean
  /** @default false */
  deleted?: boolean
  /**
   * @minLength 0
   * @maxLength 100
   */
  department?: string
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  domainUuid: string
  /**
   * @format email
   * @minLength 0
   * @maxLength 100
   */
  email?: string
  /**
   * @minLength 1
   * @maxLength 49
   */
  firstName: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  gmdText?: string
  /**
   * @minLength 1
   * @maxLength 256
   */
  identifier: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  job?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  language?: string
  /**
   * @minLength 1
   * @maxLength 49
   */
  lastName: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  location?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  mobilePhone?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  organisation?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  phone?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  region?: string
  source: 'CWM' | 'LDAP'
  /**
   * @minLength 0
   * @maxLength 100
   */
  state?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  street?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  title?: string
  /**
   * @minLength 36
   * @maxLength 36
   */
  uuid: string
  /** Used internally for optimistic locking if we add possibility to update an entity It should not be displayed presented, its value should be resend unchanged in case update operation. */
  version: VersionNumber
  /**
   * @minLength 0
   * @maxLength 100
   */
  zipCode?: string
}

export interface EmployeeResult {
  /** @default false */
  deactivated: boolean
  /** @default false */
  deleted: boolean
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  domainUuid: string
  /**
   * @minLength 1
   * @maxLength 49
   */
  firstName: string
  /**
   * @minLength 1
   * @maxLength 256
   */
  identifier: string
  /**
   * @minLength 1
   * @maxLength 49
   */
  lastName: string
  /**
   * @minLength 36
   * @maxLength 36
   */
  uuid: string
}

/**
 * CWM.0000 - Unknown error. Server was not able to find a proper error code to describe occurred error.<br> CWM.0001 - An already started login attempt discovered for the same certificate.<br> CWM.0002 - Multiple pairing requests.<br> CWM.0003 - Communication with the key failed.<br> CWM.0004 - The request timed out.<br> CWM.0005 - C-key is not in the C-key port, insert C-key used during login<br> CWM.0006 - No key in the user key port.<br> CWM.0007 - C-key in C-key port belongs to another system, insert C-key used during login<br> CWM.0008 - Key in the user key port belongs to a different system.<br> CWM.0009 - The battery level of the key in the user key port is critically low, the battery must be replaced.<br> CWM.0010 - The battery level of the key in the user key port is low.<br> CWM.0011 - Time and date is not set in the key, program time settings on this key to make sure the key works correctly.<br> CWM.0012 - The C-key contained unknown tasks. Unrecognised tasks will be removed from the C-key<br> CWM.0013 - Not all tasks were downloaded successfully, the tasks will be deleted from the C-key<br> CWM.0014 - An error occurred when communicating with the programming device.<br> CWM.0015 - Wrong user key is inserted in the programming device.<br> CWM.0016 - Wrong c-key is inserted in the programming device.<br> CWM.0017 - Failed to read user key.<br> CWM.0018 - An error occurred when processing the result from programming device.<br> CWM.0019 - C-key programming failed because the C-key does not have room for all the tasks.<br> CWM.0020 - The key is missing in the programming device.<br> CWM.0021 - The programming was interrupted and could not be completed.<br> CWM.0022 - Out of memory.<br> CWM.0023 - The programming was interrupted and could not be completed.<br> CWM.0024 - C-key not found. Make sure the key is properly inserted into the programming device.<br> CWM.0025 - Incorrect PIN. Note that the c-key will be locked after 5 incorrect attempts.<br> CWM.0026 - The PIN has been disabled. Use the PUK code to unlock the key (Settings -> C-key settings).<br> CWM.0027 - User key not found. Make sure the key is properly inserted into the programming device.<br> CWM.0028 - Incorrect PUK. Unlock failed. Note that the c-key will be permanently locked after 25 incorrect unlock attempts.<br> CWM.0029 - The key in the first port of the programming device is not a C-key.<br>
 * @example {"code":"CWM.0001"}
 */
export type ErrorCode =
  | 'CWM.0000'
  | 'CWM.0001'
  | 'CWM.0002'
  | 'CWM.0003'
  | 'CWM.0004'
  | 'CWM.0005'
  | 'CWM.0006'
  | 'CWM.0007'
  | 'CWM.0008'
  | 'CWM.0009'
  | 'CWM.0010'
  | 'CWM.0011'
  | 'CWM.0012'
  | 'CWM.0013'
  | 'CWM.0014'
  | 'CWM.0015'
  | 'CWM.0016'
  | 'CWM.0017'
  | 'CWM.0018'
  | 'CWM.0019'
  | 'CWM.0020'
  | 'CWM.0021'
  | 'CWM.0022'
  | 'CWM.0023'
  | 'CWM.0024'
  | 'CWM.0025'
  | 'CWM.0026'
  | 'CWM.0027'
  | 'CWM.0028'
  | 'CWM.0029'

/**
 * Information about occurred errors with error code and detailed message.
 * @example {"code":"CWM.0001","message":"An already started login attempt discovered for the same certificate."}
 */
export interface ErrorResponse {
  /** CWM.0000 - Unknown error. Server was not able to find a proper error code to describe occurred error.<br> CWM.0001 - An already started login attempt discovered for the same certificate.<br> CWM.0002 - Multiple pairing requests.<br> CWM.0003 - Communication with the key failed.<br> CWM.0004 - The request timed out.<br> CWM.0005 - C-key is not in the C-key port, insert C-key used during login<br> CWM.0006 - No key in the user key port.<br> CWM.0007 - C-key in C-key port belongs to another system, insert C-key used during login<br> CWM.0008 - Key in the user key port belongs to a different system.<br> CWM.0009 - The battery level of the key in the user key port is critically low, the battery must be replaced.<br> CWM.0010 - The battery level of the key in the user key port is low.<br> CWM.0011 - Time and date is not set in the key, program time settings on this key to make sure the key works correctly.<br> CWM.0012 - The C-key contained unknown tasks. Unrecognised tasks will be removed from the C-key<br> CWM.0013 - Not all tasks were downloaded successfully, the tasks will be deleted from the C-key<br> CWM.0014 - An error occurred when communicating with the programming device.<br> CWM.0015 - Wrong user key is inserted in the programming device.<br> CWM.0016 - Wrong c-key is inserted in the programming device.<br> CWM.0017 - Failed to read user key.<br> CWM.0018 - An error occurred when processing the result from programming device.<br> CWM.0019 - C-key programming failed because the C-key does not have room for all the tasks.<br> CWM.0020 - The key is missing in the programming device.<br> CWM.0021 - The programming was interrupted and could not be completed.<br> CWM.0022 - Out of memory.<br> CWM.0023 - The programming was interrupted and could not be completed.<br> CWM.0024 - C-key not found. Make sure the key is properly inserted into the programming device.<br> CWM.0025 - Incorrect PIN. Note that the c-key will be locked after 5 incorrect attempts.<br> CWM.0026 - The PIN has been disabled. Use the PUK code to unlock the key (Settings -> C-key settings).<br> CWM.0027 - User key not found. Make sure the key is properly inserted into the programming device.<br> CWM.0028 - Incorrect PUK. Unlock failed. Note that the c-key will be permanently locked after 25 incorrect unlock attempts.<br> CWM.0029 - The key in the first port of the programming device is not a C-key.<br> */
  code?: ErrorCode
  message?: string
}

/**
 * Random value that ensures the uniqueness of login process
 * @example {"interactionRequestId":"4047e105-1a92-4804-8b98-2411eb63aa8a"}
 */
export interface InteractionRequestId {
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  interactionRequestId: string
}

export type JobStatus =
  | 'CREATED'
  | 'STARTED'
  | 'DONE'
  | 'FAILED'
  | 'CANCELLED'
  | 'PENDING_APPROVAL'
  | 'PENDING_CANCEL'
  | 'REJECTED'
  | 'REPLACED'
  | 'OVERFLOWED'

export type KeyDetails = DynamicKey | BasicKey | CLIQKey

export interface KeyHolder {
  employee?: boolean
  /**
   * @minLength 0
   * @maxLength 49
   */
  firstName?: string
  /**
   * @minLength 1
   * @maxLength 255
   */
  identifier?: string
  /**
   * @minLength 0
   * @maxLength 49
   */
  lastName?: string
}

export interface KeyHolderNotificationSettings {
  city: boolean
  company: boolean
  companyAddress: boolean
  country: boolean
  department: boolean
  domain: boolean
  email: boolean
  enabled: boolean
  firstName: boolean
  job: boolean
  language: boolean
  location: boolean
  mobilePhone: boolean
  phone: boolean
  region: boolean
  state: boolean
  street: boolean
  surname: boolean
  title: boolean
  uniqueIdentifier: boolean
  zipCode: boolean
}

export type KeyHolderType = 'EMPLOYEE' | 'VISITOR' | 'PROPERTY'

/** Represents a key job type */
export type KeyJobType =
  | 'LOCAL_KEY_VALIDITY_AUTHORISATION_SCHEDULE_UPDATE'
  | 'LOCAL_KEY_VALIDITY_AUTHORISATION_SCHEDULE_PIN_VALIDATION_UPDATE'
  | 'LOCAL_KEY_VALIDITY_SCHEDULE_UPDATE'
  | 'LOCAL_KEY_VALIDITY_SCHEDULE_PIN_VALIDATION_UPDATE'
  | 'LOCAL_KEY_AUTHORISATION_UPDATE'
  | 'LOCAL_KEY_VALIDITY_UPDATE'
  | 'LOCAL_KEY_PIN_VALIDATION_UPDATE'
  | 'LOCAL_KEY_SCHEDULE_UPDATE'
  | 'LOCAL_KEY_READ_AUDIT_TRAIL'
  | 'LOCAL_KEY_VALIDITY_PIN_VALIDATION_UPDATE'
  | 'LOCAL_KEY_ENABLE_AUDIT_TRAIL'
  | 'LOCAL_KEY_DISABLE_AUDIT_TRAIL'
  | 'REMOTE_KEY_ENABLE_AUDIT_TRAIL'
  | 'REMOTE_KEY_DISABLE_AUDIT_TRAIL'
  | 'REMOTE_KEY_AUTHORISATION_UPDATE'
  | 'REMOTE_KEY_VALIDITY_UPDATE'
  | 'REMOTE_KEY_AUDITTRAIL_REQUEST'
  | 'REMOTE_KEY_FIRMWARE_UPGRADE'
  | 'REMOTE_KEY_SCHEDULE_UPDATE'
  | 'REMOTE_KEY_PIN_VALIDATION_UPDATE'
  | 'AUTOMATIC_READ_AUDIT_TRAIL'

/** Information about pending key updates */
export interface KeyPendingUpdates {
  /** Represents state of a job */
  status?: PendingUpdatesJobStatus
  /** Represents a key job type */
  type?: KeyJobType
}

export interface KeyResult {
  assignedTo: KeyHolder
  /**
   * @minLength 1
   * @maxLength 255
   */
  marking: string
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string
  /** @default false */
  pendingUpdate: boolean
  /**
   * @minLength 0
   * @maxLength 255
   */
  secondMarking: string
  status: Status
  type: KeyType
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  uuid: string
}

/** No revalidation in response means that revalidation is disabled for the key. */
export interface KeyRevalidation {
  /**
   * No expirationDateTime means the revalidation feature is enabled in the software but the configuration is not yet programmed to the key. A key update is needed in order for this value to be set.
   * @format date-time
   */
  expirationDateTime?: string
  /**
   * No oneTimeUpdate means that feature is disabled
   * @example "CONSUMED"
   */
  oneTimeUpdate?: 'AVAILABLE' | 'CONSUMED'
  /**
   * @min 1
   * @example 15
   */
  timeIntervalInMinutes: number
}

/**
 * Available for quartz and dynamic keys. Schedule with empty timeIntervals list means that the schedule for this key is never valid. No schedule property means that the key does not support schedule feature (i.e. it may be mechanical key or C-Key).
 * @example {"alwaysActiveSchedule":false,"timeIntervals":[{"timeInterval":"R/-W-5T01:39/T16:39"},{"timeInterval":"R/-W-3-5T08:20/T16:40"},{"timeInterval":"R/-W-7-5T01:28/T14:48","cylinderPlugUuid":"aea13eef-e1e3-45c3-bacb-2170842ed973"},{"timeInterval":"R/-W-2-6T00:00/T23:59","cylinderPlugUuid":"ac6df71d-cce2-4c55-895b-cb91bc2e6db3"}]}
 */
export interface KeySchedule {
  alwaysActiveSchedule: boolean
  timeIntervals: TimeInterval[]
}

export type KeyType = 'NORMAL' | 'QUARTZ' | 'DYNAMIC' | 'MECHANICAL'

export interface KeyUpdate {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string
}

/** Available for Normal, Quartz and Dynamic keys. No validity means that the key does not support this feature (i.e. it may be mechanical key or C-key). */
export interface KeyValidity {
  /**
   * The date and time in UTC. Only applies to DATES validity type. No endDateTime means that the key is valid without upper time limit.
   * @format date-time
   */
  endDateTime?: string
  /** No revalidation in response means that revalidation is disabled for the key. */
  revalidation?: KeyRevalidation
  /**
   * The date and time in UTC. Only applies to DATES validity type.
   * @format date-time
   */
  startDateTime?: string
  /** @example "DATES" */
  validityType: 'ALWAYS' | 'DATES' | 'NEVER'
}

/** Primary information about currently logged in administrator. */
export interface LoggedInAdministrator {
  /** Key holder who has been handed out CKey. When the MasterCkey used for login is not handed out `keyHolder` is not included in the response. */
  keyHolder?: {
    /**
     * @format email
     * @minLength 1
     * @maxLength 100
     * @example "johnsmith@assaabloy.com"
     */
    email: string
    /**
     * @minLength 1
     * @maxLength 50
     * @example "John"
     */
    firstName: string
    /**
     * @minLength 1
     * @maxLength 50
     * @example "Smith"
     */
    lastName: string
    /**
     * @format uuid
     * @minLength 36
     * @maxLength 36
     * @example "2ed16679-cb2b-4238-87d7-2c771508a35"
     */
    uuid: string
  }
  /** CKey user account. */
  userAccount: {
    /**
     * @minLength 0
     * @maxLength 255
     * @example "PR03"
     */
    displayName: string
    /**
     * @format uuid
     * @minLength 36
     * @maxLength 36
     * @example "2b923c4b-c70d-4e45-81a4-bd92d80d5f58"
     */
    uuid: string
  }
}

/**
 * Necessary to authenticate by C-Key
 * @example {"pin":"123456"}
 */
export interface LoginInitRequest {
  /**
   * @minLength 6
   * @maxLength 6
   */
  pin: string
}

/** INITIATING - Login process started but CLIQ Connect PC is inactive or no C-Key in Local PD<br> WAITING_PARING - CLIQ Connect PC is active and popup has been shown<br> COMMUNICATING - During authentication process (i.e. PIN verification)<br> AUTHENTICATED - Login process is successful<br> ERROR - When previous request has been canceled/new login request started/incorrect PIN entered */
export type LoginState = 'INITIATING' | 'WAITING_PARING' | 'COMMUNICATING' | 'AUTHENTICATED' | 'ERROR'

/** @example [{"state":"AUTHENTICATED","accessToken":"eyJhbGciOiJSUzI1NiIsInR5cC...","refreshToken":"eyJhbGciOiJIUzI1NiIsInR5cC..."}] */
export interface LoginStatusResponse {
  accessToken: string | null
  /** Information about occurred errors with error code and detailed message. */
  error?: ErrorResponse
  refreshToken: string | null
  /** INITIATING - Login process started but CLIQ Connect PC is inactive or no C-Key in Local PD<br> WAITING_PARING - CLIQ Connect PC is active and popup has been shown<br> COMMUNICATING - During authentication process (i.e. PIN verification)<br> AUTHENTICATED - Login process is successful<br> ERROR - When previous request has been canceled/new login request started/incorrect PIN entered */
  state: LoginState
}

/** Mechanical Plug */
export interface MechanicalPlug {
  domain: Domain
  type: 'MECHANICAL'
}

/** Represents state of a job */
export type PendingUpdatesJobStatus = 'CREATED' | 'STARTED' | 'PENDING_APPROVAL'

export type PermissionLevel = 'FULL' | 'VIEW' | 'LIST' | 'NONE'

export interface Permissions {
  ACCESS_PROFILE?: PermissionLevel
  ACCESS_PROFILE_AUTHORISATION?: PermissionLevel
  APPROVAL?: PermissionLevel
  AUDIT_TRAIL?: PermissionLevel
  AUTOMATIC_AUDIT_TRAIL?: PermissionLevel
  CKEY?: PermissionLevel
  CKEY_HAND_IN_HAND_OUT?: PermissionLevel
  CYLINDER?: PermissionLevel
  CYLINDER_AUTHORISATION?: PermissionLevel
  DOMAIN?: PermissionLevel
  EMPLOYEE?: PermissionLevel
  FIRMWARE?: PermissionLevel
  FLEXIBLE_REVALIDATION?: PermissionLevel
  HAND_IN_HAND_OUT?: PermissionLevel
  IMPORT_EMPLOYEES?: PermissionLevel
  KEY?: PermissionLevel
  KEY_AUTHORISATION?: PermissionLevel
  KEY_HOLDER_DEACTIVATION?: PermissionLevel
  KEY_SCHEDULE?: PermissionLevel
  KEY_SCHEDULE_BY_TEMPLATE?: PermissionLevel
  KEY_UPDATE_HISTORY?: PermissionLevel
  KEY_VALIDITY?: PermissionLevel
  LDAP_INTEGRATION?: PermissionLevel
  MAINTENANCE?: PermissionLevel
  PROGRAMMING?: PermissionLevel
  RECEIPT_TEMPLATE?: PermissionLevel
  REMOTE_PD?: PermissionLevel
  ROLE?: PermissionLevel
  SCHEDULE_TEMPLATE?: PermissionLevel
  STATISTICS?: PermissionLevel
  SYSTEM_SETTING?: PermissionLevel
  SYSTEM_STATUS?: PermissionLevel
  TEMPORARY_ACCESS_GROUP?: PermissionLevel
  USER_ACCOUNT?: PermissionLevel
  VISITOR?: PermissionLevel
}

/** @example {"uuid":"2ed16679-cb2b-4238-87d7-2c771508a35c","identifier":"property-1","email":"property-1@assaabloy.com","location":"Location 1","otherInformation":"Extra property info","rooms":"2+","managedBy":"ADMIN","status":"HANDED_OUT","address":{"street":"street 1","zipCode":"30-256","city":"Cracow"},"emailUnique":true,"tenant":{"uuid":"600dc99c-549a-4ed5-bcd3-99b816cc4121"}} */
export interface PropertyDetails {
  address: Address
  /**
   * @format email
   * @minLength 0
   * @maxLength 100
   */
  email: string
  emailUnique?: boolean
  /**
   * @minLength 1
   * @maxLength 256
   */
  identifier: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  location: string | null
  managedBy: PropertyManagedBy
  /**
   * @minLength 0
   * @maxLength 100
   */
  otherInformation: string | null
  /**
   * @minLength 0
   * @maxLength 100
   */
  rooms: string | null
  status: PropertyStatus
  /** When set to null, no tenant user account exists for that property. */
  tenant: Tenant | null
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  uuid: string
}

/** @example {"email":"property-1@assaabloy.com","location":"Location 1","otherInformation":"Extra property info","rooms":"2+","address":{"street":"street 1","zipCode":"30-256","city":"Cracow"}} */
export interface PropertyDetailsUpdateRequest {
  address?: Address
  /**
   * @format email
   * @minLength 0
   * @maxLength 100
   */
  email?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  location?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  otherInformation?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  rooms?: string
}

export type PropertyManagedBy = 'ADMIN' | 'TENANT'

export interface PropertyResult {
  address: Address
  /**
   * @minLength 0
   * @maxLength 256
   */
  identifier: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  location?: string
  managedBy: PropertyManagedBy
  status: PropertyStatus
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  uuid: string
}

export type PropertyStatus = 'HANDED_OUT' | 'IN_STOCK'

export interface SearchCylindersRequest {
  /**
   * StartsWith criteria for cylinder group
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  group?: string
  /**
   * StartsWith criteria for Location
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  location?: string
  /**
   * StartsWith criteria for Marking
   * @minLength 0
   * @maxLength 255
   * @default ""
   */
  marking?: string
  /**
   * StartsWith criteria for Name
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  name?: string
  /** filter criteria for cylinder Status */
  statuses?: CylinderStatus[]
}

export interface SearchCylindersResponse {
  cylinders: CylinderResult[]
}

export interface SearchEmployeeRequest {
  /**
   * StartsWith criteria for Name of Access Profile assigned to Employee
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  accessProfile?: string
  /**
   * StartsWith criteria for City
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  city?: string
  /**
   * StartsWith criteria for Company address
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  companyAddress?: string
  /**
   * StartsWith criteria for Country
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  country?: string
  /**
   * StartsWith criteria for Department
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  department?: string
  /**
   * StartsWith criteria for Name of Domain of Employee
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  domain?: string
  /**
   * StartsWith criteria for Email
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  email?: string
  /**
   * StartsWith criteria for First name
   * @minLength 0
   * @maxLength 49
   * @default ""
   */
  firstName?: string
  /**
   * StartsWith criteria for Gmd Text
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  gmdText?: string
  /**
   * StartsWith criteria for Identifier
   * @minLength 0
   * @maxLength 256
   * @default ""
   */
  identifier?: string
  /**
   * StartsWith criteria for Job
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  job?: string
  /**
   * StartsWith criteria for Language
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  language?: string
  /**
   * StartsWith criteria for Last name
   * @minLength 0
   * @maxLength 49
   * @default ""
   */
  lastName?: string
  /**
   * StartsWith criteria for Location
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  location?: string
  /**
   * StartsWith criteria for Mobile
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  mobilePhone?: string
  /**
   * StartsWith criteria for Organisation
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  organisation?: string
  /**
   * StartsWith criteria for Phone
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  phone?: string
  /**
   * StartsWith criteria for Postcode
   * @default ""
   */
  postcode?: string
  /**
   * StartsWith criteria for Region
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  region?: string
  /**
   * Show Connect+ users
   * @default true
   */
  showConnectPlusUsers?: boolean
  /**
   * Show deactivated users
   * @default false
   */
  showDeactivatedUsers?: boolean
  /**
   * Show deleted users
   * @default false
   */
  showDeletedUsers?: boolean
  /**
   * Show Non Connect+ users
   * @default true
   */
  showNonConnectPlusUsers?: boolean
  /**
   * StartsWith criteria for State
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  state?: string
  /**
   * StartsWith criteria for Street
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  street?: string
  /**
   * StartsWith criteria for Title
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  title?: string
}

export interface SearchEmployeeResponse {
  employees: EmployeeResult[]
}

export interface SearchKeysRequest {
  /** filter criteria for Key Assigned */
  assigned?: Assigned[]
  /**
   * StartsWith criteria for assigned Keyholder First Name
   * @minLength 0
   * @maxLength 49
   * @default ""
   */
  assignedToFirstName?: string
  /**
   * StartsWith criteria for Assigned Keyholder Identifier or Property Name
   * @minLength 0
   * @maxLength 255
   * @default ""
   */
  assignedToIdentifier?: string
  /**
   * StartsWith criteria for assigned keyholder Last Name
   * @minLength 0
   * @maxLength 49
   * @default ""
   */
  assignedToLastName?: string
  /** filter criteria for key is CLIQ Connect Support */
  cliqConnectKeys?: CLIQConnectKey[]
  /**
   * StartsWith criteria for Marking
   * @minLength 0
   * @maxLength 255
   * @default ""
   */
  marking?: string
  /**
   * StartsWith criteria for Name
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  name?: string
  /** filter criteria for Key Status */
  statuses?: Status[]
  /** filter criteria for Key Type */
  types?: KeyType[]
}

export interface SearchKeysResponse {
  keys: KeyResult[]
}

export interface SearchPropertyRequest {
  /**
   * StartsWith criteria for City
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  city?: string
  /**
   * StartsWith criteria for Identifier
   * @minLength 1
   * @maxLength 256
   * @default ""
   */
  identifier?: string
  /**
   * StartsWith criteria for Location
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  location?: string
  /** Filter criteria for Status */
  status?: PropertyStatus[]
  /**
   * StartsWith criteria for Street
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  street?: string
  /**
   * StartsWith criteria for ZipCode
   * @minLength 0
   * @maxLength 100
   * @default ""
   */
  zipCode?: string
}

export interface SearchPropertyResponse {
  properties?: PropertyResult[]
}

export type Status = 'HANDED_OUT' | 'IN_STOCK' | 'LOST' | 'BROKEN'

export interface SystemInfo {
  /**
   * ASSA ABLOY operating company codes from 0 to 29 inclusive as of April 2024. New additions will start from 30.
   * @min 0
   * @max 255
   * @example 3
   */
  aaCompanyCode: number
  /**
   * Branding identity code for Master Key System from 256 to 270 inclusive as of April 2024.
   * @min 256
   * @max 270
   * @example 256
   */
  brandingCode: number
  /**
   * C-Key marking.
   * @maxLength 255
   * @example "PR03"
   */
  cKeyMarking: string
  /**
   * Master Key System name.
   * @maxLength 15
   * @example "V1002594"
   */
  mksName: string
  /**
   * Type of Master Key System.
   * @example "STANDARD"
   */
  mksType: 'STANDARD' | 'MULTI_TENANT'
  /**
   * Remote Master Key System.
   * @example true
   */
  remoteSystem: boolean
}

export interface SystemSettings {
  /** Property is set when license is ACTIVE, MKS is marked as Remote and administrator has permission SYSTEM_SETTING:VIEW */
  wallPDGeneration2_802_1x_authenticationSettings?: SystemSettingsWallPdGeneration28021XSettings
  /** Property is set when license is ACTIVE and administrator has permission SYSTEM_SETTING:VIEW */
  administrationSettings?: SystemSettingsAdministrationSettings
  /** Property is set when license is ACTIVE and administrator has permission SYSTEM_SETTINGS:VIEW and MKS feature CONNECT_APP_INTEGRATION is enabled in the license */
  connectPlusIntegrationSettings?: SystemSettingsConnectPlusIntegrationSettings
  /** Property is set when license is ACTIVE */
  generalSettings?: SystemSettingsGeneralSettings
  /** Property is set when license is ACTIVE and administrator has permission LDAP_INTEGRATION:VIEW and MKS feature LDAP is enabled in the license */
  identityIntegrationSettings?: SystemSettingsIdentityIntegrationSettings
  /** Property is set when license is ACTIVE and administrator has permission SYSTEM_SETTING:VIEW */
  keySettings?: SystemSettingsKeySettings
  license: SystemSettingsLicense
  /** Property is set when license is ACTIVE and administrator has permission SYSTEM_SETTING:VIEW */
  notificationSettings?: SystemSettingsNotificationSettings
  /** Property is set when license is ACTIVE, MKS is marked as Remote and administrator has permission SYSTEM_SETTING:VIEW */
  remoteSettings?: SystemSettingsRemoteSettings
  /** Property is set when license is ACTIVE and administrator has permission SYSTEM_STATUS:VIEW */
  systemStatus?: SystemSettingsServicesStatus
}

export interface SystemSettingsAdministrationSettings {
  collectLastLoginDateTimeEnabled: boolean
  /**
   * @maxItems 30
   * @minItems 0
   */
  cylinderCustomFields: SystemSettingsCylinderCustomField[]
  /** @min 0 */
  defaultDaysInOverdueKeySearch: number
  defaultLanguage:
    | 'ar_SA'
    | 'zh_CN'
    | 'zh_TW'
    | 'cs_CZ'
    | 'da_DK'
    | 'nl_NL'
    | 'en_GB'
    | 'en_US'
    | 'fi_FI'
    | 'fr_FR'
    | 'de_DE'
    | 'hu_HU'
    | 'it_IT'
    | 'ja_JP'
    | 'ko_KR'
    | 'no_NO'
    | 'pl_PL'
    | 'pt_BR'
    | 'ro_RO'
    | 'ru_RU'
    | 'sr_RS'
    | 'es_ES'
    | 'sv_SE'
    | 'tr_TR'
  externalLinksRootUrl: string
  globalExportDelimiter: ',' | ';'
  /** Property is set when license has DOMAINS feature and administrator has permission DOMAIN:VIEW */
  initialCylinderDomain: Domain
  /** Property is set when license has DOMAINS feature and administrator has permission DOMAIN:VIEW */
  initialKeyDomain: Domain
  /** Property is set when license has DOMAINS feature and administrator has permission DOMAIN:VIEW */
  initialPersonDomain: Domain
  permanentlyDeleteKeyHoldersEnabled: boolean
  /**
   * @min 1
   * @max 36600
   */
  removeAuditTrailsAndEventsOlderThanDays: number
  useCombinedKeyReceipts: boolean
}

export interface SystemSettingsConnectPlusIntegrationSettings {
  accessProfilesListingEnabled: boolean
  accessibleCylindersListingEnabled: boolean
  includeMechanicalCylinders: boolean
}

export interface SystemSettingsCylinderCustomField {
  /**
   * @minLength 1
   * @maxLength 255
   */
  name: string
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  uuid: string
}

export interface SystemSettingsGeneralSettings {
  approvalsEnabled: boolean
  blockingLostKeysWithUserKeysEnabled: boolean
  /** Property is set when MKS feature FLEXIBLE_REVALIDATION is enabled in the license */
  flexibleRevalidationEnabled?: boolean
  hierarchicalAdministratorsEnabled: boolean
  silentlyBlockLostKeysEnabled: boolean
  supportsCylinderGroups: boolean
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Europe/Warsaw"
   */
  systemBaseTimeZone: string
  /** Property is set when MKS feature WEB_SERVICES is enabled in the license */
  webServiceIntegrationEnabled?: boolean
}

export interface SystemSettingsIdentityIntegrationSettings {
  ldap: SystemSettingsLdapSettings
}

export interface SystemSettingsKeySettings {
  /**
   * @min 0
   * @max 36500
   */
  defaultHandOutDays: number
  /**
   * @min 0
   * @max 36500
   */
  maxValidityDays: number
  /** Property set when license has PIN_VALIDATION feature */
  pinValidationInHandOutEnabled?: boolean
  /**
   * Property set when license has PIN_VALIDATION feature
   * @min 1
   * @max 64800
   */
  pinValidationInHandOutIntervalMinutes?: number
  /** Property set when license has REVALIDATION feature */
  revalidationInHandOutEnabled?: boolean
  /**
   * Property set when license has REVALIDATION feature
   * @min 5
   * @max 1051200
   */
  revalidationInHandOutIntervalMinutes?: number
  validityType: 'ALWAYS' | 'DATES' | 'NEVER'
}

export interface SystemSettingsLdapSettings {
  baseDn: string
  connectionType: 'START_TLS' | 'LDAPS'
  enabled: boolean
  host: string
  port: number
  searchFilter: string
  serverType: string
  userName: string
}

export interface SystemSettingsLicense {
  /** @format date-time */
  expirationDateTime: string
  licensedFeatures: SystemSettingsLicenseFeatures
  /**
   * License status:
   * * ACTIVE - license is valid
   * * EXPIRED - license expirationDateTime is between soft and hard expiration time
   * * MISSING - there is no license for given MKS
   * * LOCKED - license hard expiration time passed, or license issue time is in the future
   */
  status: 'ACTIVE' | 'EXPIRED' | 'LOCKED' | 'MISSING'
}

export interface SystemSettingsLicenseFeatures {
  accessProfiles: boolean
  connectAppIntegration: boolean
  cylinderGroups: boolean
  domains: boolean
  extendedAuditTrail: boolean
  flexibleRevalidation: boolean
  ldapIntegration: boolean
  pinValidation: boolean
  remote: boolean
  revalidation: boolean
  temporaryAccessGroups: boolean
  webServices: boolean
}

export interface SystemSettingsNotificationSettings {
  afterEmployeeDataUpdate: KeyHolderNotificationSettings
  /** Property set when license has REMOTE feature */
  afterRemoteUpdate?: AfterRemoteUpdateNotificationSettings
  afterVisitorDataUpdate: KeyHolderNotificationSettings
  /** Property set when license has REMOTE feature */
  afterWallPdGoOffline?: WallPdGoOfflineNotificationSettings
  enabled: boolean
}

export interface SystemSettingsRemoteSettings {
  /**
   * @minLength 1
   * @maxLength 255
   */
  alternativeUrl: string
  /**
   * Remote Service URL that is set in CWM Server configuration and is used for communication between CWM Service and Remote Service.
   * @minLength 1
   * @maxLength 255
   */
  generalUrl: string
  serverCaCertificate: CertificateDescription
  /**
   * Remote Service URL that will be used by Programing Devices. Usually it should be the same as globalUrl.
   * @minLength 1
   * @maxLength 255
   */
  url: string
}

export interface SystemSettingsServicesStatus {
  mailServiceStatus: 'UNKNOWN' | 'ONLINE' | 'OFFLINE'
  remoteServiceStatus: 'UNKNOWN' | 'ONLINE' | 'OFFLINE'
}

export interface SystemSettingsWallPdGeneration28021XSettings {
  enabled: boolean
  host: string
  serverCaCertificate: CertificateDescription
}

export interface Tenant {
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  uuid: string
}

/**
 * For time intervals applicable to all cylinder plugs there will be no cylinderPlugUuid
 * @example {"timeInterval":"R/-W-2-6T00:00/T23:59","cylinderPlugUuid":"ac6df71d-cce2-4c55-895b-cb91bc2e6db3"}
 */
export interface TimeInterval {
  /**
   * CylinerPlugUuid of the cylinder plug associated with this time interval.
   * @minLength 36
   * @maxLength 36
   * @example "ac6df71d-cce2-4c55-895b-cb91bc2e6db3"
   */
  cylinderPlugUuid?: string
  /**
   * A time interval representation follows from the ISO 8601 representation of unbounded repeating time intervals. Important: Time interval should be defined in the MKS timezone. The representation for a single day interval starts from 'R/-W-' prefix, then comes the day in a number format from 1 (Monday) to 7 (Sunday), then the start and the end time of the interval each beginning with the letter T so 'R/-W-5T01:39/T16:39' means Friday from 1:39 to 16:39. The representation for a multiday interval starts from 'R/-W-' prefix, then comes the start day in a number format from 1 (Monday) to 7 (Sunday), then '-', then the end day, then the start and the end time of the interval each beginning with the letter T so 'R/-W-2-6T00:00/T06:00' means from Tuesday 00:00 to Saturday 06:00.
   * @example "R/-W-3-5T08:20/T16:40"
   */
  timeInterval: string
}

/** @example {"validity":{"validityType":"DATES","startDateTime":"2059-12-30T23:54:00.000Z","endDateTime":"2060-01-01T00:00:00.000Z","revalidation":{"timeIntervalInMinutes":10080,"expirationDateTime":"2024-12-30T23:54:00.000Z","oneTimeUpdate":"CONSUMED"}},"schedule":{"timeIntervals":[{"timeInterval":"R/-W-1-5T02:03/T20:34"},{"timeInterval":"R/-W-7-3T11:06/T23:40","cylinderPlugUuid":"9f32191b-7172-497c-b10b-79de14d1f1e2"}]},"pendingValidity":{"validityType":"ALWAYS"},"pendingSchedule":{"timeIntervals":[{"timeInterval":"R/-W-1-6T02:03/T20:34"},{"timeInterval":"R/-W-7-3T22:06/T23:40","cylinderPlugUuid":"9f32191b-7172-497c-b10b-79de14d1f1e2"}]}} */
export interface TimeSettings {
  /** Available for quartz and dynamic keys. Schedule with empty timeIntervals list means that the schedule for this key is never valid. No schedule property means that the key does not support schedule feature (i.e. it may be mechanical key or C-Key). */
  pendingSchedule?: KeySchedule
  /** Available for Normal, Quartz and Dynamic keys. No validity means that the key does not support this feature (i.e. it may be mechanical key or C-key). */
  pendingValidity?: KeyValidity
  /** Available for quartz and dynamic keys. Schedule with empty timeIntervals list means that the schedule for this key is never valid. No schedule property means that the key does not support schedule feature (i.e. it may be mechanical key or C-Key). */
  schedule?: KeySchedule
  /** Available for Normal, Quartz and Dynamic keys. No validity means that the key does not support this feature (i.e. it may be mechanical key or C-key). */
  validity?: KeyValidity
}

/** Used internally for optimistic locking if we add possibility to update an entity It should not be displayed presented, its value should be resend unchanged in case update operation. */
export type VersionNumber = number

/** @example {"uuid":"ac6df71d-cce2-4c55-895b-cb91bc2e6db1","version":12,"firstName":"Jan","lastName":"Kowalski","domainUuid":"376fa87a-b9b8-4b06-b122-11887f35fb51","identifier":"jankowalski","connectPlusUser":true,"email":"jan.kowalski@example.com","phone":"+48123456789","title":"Mr.","organisation":"Sample Company","department":"Electrical Infrastructure Department","street":"Aleja Słowackiego","zipCode":"11-111","language":"Polish","region":"Powiat Krakowski","job":"Receptionist","city":"Kraków","state":"Małopolska","country":"Poland","companyAddress":"Aleja Słowackiego","location":"Aleja Mickiewicza","mobilePhone":"+48987654321"} */
export interface Visitor {
  /**
   * @minLength 0
   * @maxLength 100
   */
  city?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  companyAddress?: string
  connectPlusUser?: boolean
  /**
   * @minLength 0
   * @maxLength 100
   */
  country?: string
  /** @default false */
  deleted?: boolean
  /**
   * @minLength 0
   * @maxLength 100
   */
  department?: string
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  domainUuid: string
  /**
   * @format email
   * @minLength 0
   * @maxLength 100
   */
  email?: string
  /**
   * @minLength 1
   * @maxLength 49
   */
  firstName: string
  /**
   * @minLength 1
   * @maxLength 256
   */
  identifier: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  job?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  language?: string
  /**
   * @minLength 1
   * @maxLength 49
   */
  lastName: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  location?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  mobilePhone?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  organisation?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  phone?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  region?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  state?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  street?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  title?: string
  /**
   * @minLength 36
   * @maxLength 36
   */
  uuid: string
  /** Used internally for optimistic locking if we add possibility to update an entity It should not be displayed presented, its value should be resend unchanged in case update operation. */
  version: VersionNumber
  /**
   * @minLength 0
   * @maxLength 100
   */
  zipCode?: string
}

export interface WallPdGoOfflineNotificationSettings {
  /**
   * @min 1
   * @max 100
   * @example 10
   */
  consecutiveMissingHeartBeats: number
  enabled: boolean
  /**
   * @format email
   * @maxLength 20000
   */
  recipientEmail: string
}
