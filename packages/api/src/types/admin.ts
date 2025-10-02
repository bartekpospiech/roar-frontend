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

export enum Assigned {
  VISITOR = 'VISITOR',
  EMPLOYEE = 'EMPLOYEE',
  UNASSIGNED = 'UNASSIGNED',
}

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

export enum CLIQConnectKey {
  CLIQ_CONNECT_KEY = 'CLIQ_CONNECT_KEY',
  NON_CLIQ_CONNECT_KEY = 'NON_CLIQ_CONNECT_KEY',
}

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
  /**
   * @minLength 0
   * @maxLength 255
   */
  lengthSideA: string | null
  /**
   * @minLength 0
   * @maxLength 255
   */
  lengthSideB: string | null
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

export type CylinderDetailsUpdate = CylinderUpdate

export interface CylinderGroup {
  /**
   * @minLength 0
   * @maxLength 100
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
export enum CylinderPlugJobType {
  REPROGRAMMING = 'REPROGRAMMING',
  LOST_KEY_PROGRAMMING = 'LOST_KEY_PROGRAMMING',
  READ_AUDIT_TRAIL = 'READ_AUDIT_TRAIL',
  CYLINDERAUTHORISATIONUPDATECYLINDERGROUPCHANGE = 'CYLINDER_AUTHORISATION_UPDATE CYLINDER_GROUP_CHANGE',
  CYLINDER_OFFSET_UPDATE = 'CYLINDER_OFFSET_UPDATE',
  CYLINDER_AUDIT_TRAIL_ENABLE = 'CYLINDER_AUDIT_TRAIL_ENABLE',
  CYLINDER_AUDIT_TRAIL_DISABLE = 'CYLINDER_AUDIT_TRAIL_DISABLE',
}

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

export enum CylinderStatus {
  IN_STOCK = 'IN_STOCK',
  INSTALLED = 'INSTALLED',
  BROKEN = 'BROKEN',
}

export enum CylinderType {
  ELECTRONIC = 'ELECTRONIC',
  MECHANICAL = 'MECHANICAL',
}

/** Cylinder */
export interface CylinderUpdate {
  /**
   * @minLength 0
   * @maxLength 255
   */
  lengthSideA?: string
  /**
   * @minLength 0
   * @maxLength 255
   */
  lengthSideB?: string
  /**
   * @minLength 0
   * @maxLength 255
   */
  location?: string
  /**
   * Name can not start or end with whitespace
   * @minLength 1
   * @maxLength 100
   * @pattern ^[^\s](?:.*[^\s])?$
   * @example "New name for cylinder"
   */
  name?: string
  plugA?: PlugUpdate
  /** For double cylinders, both plugA and plugB must be included together — neither can be modified independently. For single cylinders, only plugA must be included; plugB must not be present in the request. */
  plugB?: PlugUpdate
}

export interface Domain {
  /**
   * @minLength 0
   * @maxLength 100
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
 * CWM internal code meaning: <ul> <li>CWM.00.000 - Generic CWM error.</li> <li>CWM.01.000 - Generic login error.</li> <li>CWM.01.001 - An already started login attempt discovered for the same certificate.</li> <li>CWM.01.002 - Multiple pairing requests.</li> <li>CWM.01.003 - Communication with the key failed.</li> <li>CWM.02.000 - Generic local PD error.</li> <li>CWM.02.001 - The request timed out.</li> <li>CWM.02.002 - C-key is not in the C-key port, insert C-key used during login!</li> <li>CWM.02.003 - No key in the user key port.</li> <li>CWM.02.004 - C-key in C-key port belongs to another system, insert C-key used during login!</li> <li>CWM.02.005 - Key in the user key port belongs to a different system.</li> <li>CWM.02.006 - The battery level of the key in the user key port is critically low, the battery must be replaced.</li> <li>CWM.02.007 - The battery level of the key in the user key port is low.</li> <li>CWM.02.008 - Time and date is not set in the key, program time settings on this key to make sure the key works correctly.</li> <li>CWM.02.009 - The key in the first port of the programming device is not a C-key.</li> <li>CWM.03.000 - Generic programming error.</li> <li>CWM.03.001 - The C-key contained unknown tasks. Unrecognised tasks will be removed from the C-key.</li> <li>CWM.03.002 - Not all tasks were downloaded successfully, the tasks will be deleted from the C-key.</li> <li>CWM.03.003 - An error occurred when communicating with the programming device.</li> <li>CWM.03.004 - Wrong user key is inserted in the programming device.</li> <li>CWM.03.005 - Wrong c-key is inserted in the programming device.</li> <li>CWM.03.006 - Failed to read user key.</li> <li>CWM.03.007 - An error occurred when processing the result from programming device.</li> <li>CWM.03.008 - C-key programming failed because the C-key does not have room for all the tasks.</li> <li>CWM.03.009 - The key is missing in the programming device.</li> <li>CWM.03.010 - The programming was interrupted and could not be completed.</li> <li>CWM.03.011 - Out of memory</li> <li>CWM.03.012 - The programming was interrupted and could not be completed.</li> <li>CWM.03.013 - C-key not found. Make sure the key is properly inserted into the programming device.</li> <li>CWM.03.014 - Incorrect PIN. Note that the c-key will be locked after 5 incorrect attempts.</li> <li>CWM.03.015 - The PIN has been disabled. Use the PUK code to unlock the key (Settings -> C-key settings).</li> <li>CWM.03.016 - User key not found. Make sure the key is properly inserted into the programming device.</li> <li>CWM.03.017 - Incorrect PUK. Unlock failed. Note that the c-key will be permanently locked after 25 incorrect unlock attempts.</li> <li>CWM.04.000 - Generic job error.</li> <li>CWM.04.001 - Reading Audit trail from cylinder plug is disabled.</li> <li>CWM.04.002 - Cylinder plug has pending audit trail job.</li> <li>CWM.04.003 - Invalid job status. Only CREATED jobs can be cancelled.</li> <li>CWM.04.004 - Invalid job type.</li> <li>CWM.04.005 - Job not associated with the property.</li> <li>CWM.04.006 - Cylinder programming job assigned to a key.</li> <li>CWM.04.007 - Cancellation of key authorisation update job is unsupported.</li> <li>CWM.04.008 - Cancellation of key firmware upgrade job is unsupported.</li> <li>CWM.05.000 - Generic job assignment error.</li> <li>CWM.05.001 - Invalid assignment: Key does not exist.</li> <li>CWM.05.002 - Invalid assignment: Key is broken.</li> <li>CWM.05.003 - Invalid assignment: Key is blocked in cylinder.</li> <li>CWM.05.004 - Invalid assignment: job already assigned to another key.</li> <li>CWM.05.005 - Invalid assignment: no job can be assigned to the key.</li> <li>CWM.05.006 - Invalid assignment: no more than one READ_AUDIT_TRAIL job can be assigned to the key.</li> <li>CWM.05.007 - Invalid assignment: cylinder plug does not exist.</li> <li>CWM.05.008 - Invalid assignment: not sufficient memory on key.</li> <li>CWM.05.009 - The cylinder programming job is assigned to another key.</li> <li>CWM.05.010 - The specified cylinder does not exist or does not belong to the property.</li> <li>CWM.05.011 - Invalid assignment: no active job found for cylinder plug.</li> </ul>
 * @example {"code":"CWM.01.001"}
 */
export enum ErrorCode {
  CWM00000 = 'CWM.00.000',
  CWM01000 = 'CWM.01.000',
  CWM01001 = 'CWM.01.001',
  CWM01002 = 'CWM.01.002',
  CWM01003 = 'CWM.01.003',
  CWM02000 = 'CWM.02.000',
  CWM02001 = 'CWM.02.001',
  CWM02002 = 'CWM.02.002',
  CWM02003 = 'CWM.02.003',
  CWM02004 = 'CWM.02.004',
  CWM02005 = 'CWM.02.005',
  CWM02006 = 'CWM.02.006',
  CWM02007 = 'CWM.02.007',
  CWM02008 = 'CWM.02.008',
  CWM02009 = 'CWM.02.009',
  CWM03000 = 'CWM.03.000',
  CWM03001 = 'CWM.03.001',
  CWM03002 = 'CWM.03.002',
  CWM03003 = 'CWM.03.003',
  CWM03004 = 'CWM.03.004',
  CWM03005 = 'CWM.03.005',
  CWM03006 = 'CWM.03.006',
  CWM03007 = 'CWM.03.007',
  CWM03008 = 'CWM.03.008',
  CWM03009 = 'CWM.03.009',
  CWM03010 = 'CWM.03.010',
  CWM03011 = 'CWM.03.011',
  CWM03012 = 'CWM.03.012',
  CWM03013 = 'CWM.03.013',
  CWM03014 = 'CWM.03.014',
  CWM03015 = 'CWM.03.015',
  CWM03016 = 'CWM.03.016',
  CWM03017 = 'CWM.03.017',
  CWM04000 = 'CWM.04.000',
  CWM04001 = 'CWM.04.001',
  CWM04002 = 'CWM.04.002',
  CWM04003 = 'CWM.04.003',
  CWM04004 = 'CWM.04.004',
  CWM04005 = 'CWM.04.005',
  CWM04006 = 'CWM.04.006',
  CWM04007 = 'CWM.04.007',
  CWM04008 = 'CWM.04.008',
  CWM05000 = 'CWM.05.000',
  CWM05001 = 'CWM.05.001',
  CWM05002 = 'CWM.05.002',
  CWM05003 = 'CWM.05.003',
  CWM05004 = 'CWM.05.004',
  CWM05005 = 'CWM.05.005',
  CWM05006 = 'CWM.05.006',
  CWM05007 = 'CWM.05.007',
  CWM05008 = 'CWM.05.008',
  CWM05009 = 'CWM.05.009',
  CWM05010 = 'CWM.05.010',
  CWM05011 = 'CWM.05.011',
}

/**
 * Information about occurred errors with error code and detailed message.
 * @example {"code":"CWM.01.001","message":"An already started login attempt discovered for the same certificate."}
 */
export interface ErrorResponse {
  /** CWM internal code meaning: <ul> <li>CWM.00.000 - Generic CWM error.</li> <li>CWM.01.000 - Generic login error.</li> <li>CWM.01.001 - An already started login attempt discovered for the same certificate.</li> <li>CWM.01.002 - Multiple pairing requests.</li> <li>CWM.01.003 - Communication with the key failed.</li> <li>CWM.02.000 - Generic local PD error.</li> <li>CWM.02.001 - The request timed out.</li> <li>CWM.02.002 - C-key is not in the C-key port, insert C-key used during login!</li> <li>CWM.02.003 - No key in the user key port.</li> <li>CWM.02.004 - C-key in C-key port belongs to another system, insert C-key used during login!</li> <li>CWM.02.005 - Key in the user key port belongs to a different system.</li> <li>CWM.02.006 - The battery level of the key in the user key port is critically low, the battery must be replaced.</li> <li>CWM.02.007 - The battery level of the key in the user key port is low.</li> <li>CWM.02.008 - Time and date is not set in the key, program time settings on this key to make sure the key works correctly.</li> <li>CWM.02.009 - The key in the first port of the programming device is not a C-key.</li> <li>CWM.03.000 - Generic programming error.</li> <li>CWM.03.001 - The C-key contained unknown tasks. Unrecognised tasks will be removed from the C-key.</li> <li>CWM.03.002 - Not all tasks were downloaded successfully, the tasks will be deleted from the C-key.</li> <li>CWM.03.003 - An error occurred when communicating with the programming device.</li> <li>CWM.03.004 - Wrong user key is inserted in the programming device.</li> <li>CWM.03.005 - Wrong c-key is inserted in the programming device.</li> <li>CWM.03.006 - Failed to read user key.</li> <li>CWM.03.007 - An error occurred when processing the result from programming device.</li> <li>CWM.03.008 - C-key programming failed because the C-key does not have room for all the tasks.</li> <li>CWM.03.009 - The key is missing in the programming device.</li> <li>CWM.03.010 - The programming was interrupted and could not be completed.</li> <li>CWM.03.011 - Out of memory</li> <li>CWM.03.012 - The programming was interrupted and could not be completed.</li> <li>CWM.03.013 - C-key not found. Make sure the key is properly inserted into the programming device.</li> <li>CWM.03.014 - Incorrect PIN. Note that the c-key will be locked after 5 incorrect attempts.</li> <li>CWM.03.015 - The PIN has been disabled. Use the PUK code to unlock the key (Settings -> C-key settings).</li> <li>CWM.03.016 - User key not found. Make sure the key is properly inserted into the programming device.</li> <li>CWM.03.017 - Incorrect PUK. Unlock failed. Note that the c-key will be permanently locked after 25 incorrect unlock attempts.</li> <li>CWM.04.000 - Generic job error.</li> <li>CWM.04.001 - Reading Audit trail from cylinder plug is disabled.</li> <li>CWM.04.002 - Cylinder plug has pending audit trail job.</li> <li>CWM.04.003 - Invalid job status. Only CREATED jobs can be cancelled.</li> <li>CWM.04.004 - Invalid job type.</li> <li>CWM.04.005 - Job not associated with the property.</li> <li>CWM.04.006 - Cylinder programming job assigned to a key.</li> <li>CWM.04.007 - Cancellation of key authorisation update job is unsupported.</li> <li>CWM.04.008 - Cancellation of key firmware upgrade job is unsupported.</li> <li>CWM.05.000 - Generic job assignment error.</li> <li>CWM.05.001 - Invalid assignment: Key does not exist.</li> <li>CWM.05.002 - Invalid assignment: Key is broken.</li> <li>CWM.05.003 - Invalid assignment: Key is blocked in cylinder.</li> <li>CWM.05.004 - Invalid assignment: job already assigned to another key.</li> <li>CWM.05.005 - Invalid assignment: no job can be assigned to the key.</li> <li>CWM.05.006 - Invalid assignment: no more than one READ_AUDIT_TRAIL job can be assigned to the key.</li> <li>CWM.05.007 - Invalid assignment: cylinder plug does not exist.</li> <li>CWM.05.008 - Invalid assignment: not sufficient memory on key.</li> <li>CWM.05.009 - The cylinder programming job is assigned to another key.</li> <li>CWM.05.010 - The specified cylinder does not exist or does not belong to the property.</li> <li>CWM.05.011 - Invalid assignment: no active job found for cylinder plug.</li> </ul> */
  code?: ErrorCode
  message?: string
}

/** Notifications are first ordered by severity, with errors having the highest precedence. Within each severity level custom ordering is applied. */
export interface GlobalNotifications {
  notifications?: Notification[]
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

export enum JobStatus {
  CREATED = 'CREATED',
  STARTED = 'STARTED',
  DONE = 'DONE',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  PENDING_APPROVAL = 'PENDING_APPROVAL',
  PENDING_CANCEL = 'PENDING_CANCEL',
  REJECTED = 'REJECTED',
  REPLACED = 'REPLACED',
  OVERFLOWED = 'OVERFLOWED',
}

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

export enum KeyHolderType {
  EMPLOYEE = 'EMPLOYEE',
  VISITOR = 'VISITOR',
  PROPERTY = 'PROPERTY',
}

/** @example {"status":"SUCCESS","uuid":"abcdef01-9563-4a25-9026-f9ffeefc0170","marking":"1.3.31","type":"DYNAMIC","bluetoothSupported":"false"} */
export interface KeyInLocalPd {
  /** @default false */
  bluetoothSupported?: boolean
  /**
   * @minLength 0
   * @maxLength 255
   */
  marking?: string
  /**
   * @minLength 0
   * @maxLength 100
   */
  name?: string
  status: 'SUCCESS' | 'UNKNOWN_KEY'
  type?: 'NORMAL' | 'QUARTZ' | 'DYNAMIC' | 'MASTER_CKEY' | 'SUBMASTER_CKEY' | 'CKEY'
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  uuid?: string
}

/** @example {"status":"SUCCESS","key2":{"uuid":"abcdef01-9563-4a25-9026-f9ffeefc0170","marking":"1.3.31","type":"DYNAMIC","bluetoothSupported":"true"},"batteryLevel":"NORMAL","timeInKey":"2025-04-04T16:54:00.000Z","firmwareVersion":"16.3.5","expectedFirmwareVersion":"16.2.1"} */
export interface KeyInLocalPdExtendedInfo {
  key2?: KeyInLocalPd
  batteryLevel?: 'CRITICAL' | 'LOW' | 'NORMAL' | 'EXCELLENT'
  expectedFirmwareVersion?: string
  firmwareVersion?: string
  status: 'EMPTY_SLOT' | 'WAITING' | 'SUCCESS' | 'UNKNOWN_KEY' | 'NO_LOCAL_PD_SESSION' | 'UNKNOWN'
  /** @format date-time */
  timeInKey?: string
}

export interface KeyInLocalPdExtendedInfoStatus {
  /** Status for interaction with Local Pd */
  status: LocalPdOperationStatus
}

/** Represents a key job type */
export enum KeyJobType {
  LOCAL_KEY_VALIDITY_AUTHORISATION_SCHEDULE_UPDATE = 'LOCAL_KEY_VALIDITY_AUTHORISATION_SCHEDULE_UPDATE',
  LOCAL_KEY_VALIDITY_AUTHORISATION_SCHEDULE_PIN_VALIDATION_UPDATE = 'LOCAL_KEY_VALIDITY_AUTHORISATION_SCHEDULE_PIN_VALIDATION_UPDATE',
  LOCAL_KEY_VALIDITY_SCHEDULE_UPDATE = 'LOCAL_KEY_VALIDITY_SCHEDULE_UPDATE',
  LOCAL_KEY_VALIDITY_SCHEDULE_PIN_VALIDATION_UPDATE = 'LOCAL_KEY_VALIDITY_SCHEDULE_PIN_VALIDATION_UPDATE',
  LOCAL_KEY_AUTHORISATION_UPDATE = 'LOCAL_KEY_AUTHORISATION_UPDATE',
  LOCAL_KEY_VALIDITY_UPDATE = 'LOCAL_KEY_VALIDITY_UPDATE',
  LOCAL_KEY_PIN_VALIDATION_UPDATE = 'LOCAL_KEY_PIN_VALIDATION_UPDATE',
  LOCAL_KEY_SCHEDULE_UPDATE = 'LOCAL_KEY_SCHEDULE_UPDATE',
  LOCAL_KEY_READ_AUDIT_TRAIL = 'LOCAL_KEY_READ_AUDIT_TRAIL',
  LOCAL_KEY_VALIDITY_PIN_VALIDATION_UPDATE = 'LOCAL_KEY_VALIDITY_PIN_VALIDATION_UPDATE',
  LOCAL_KEY_ENABLE_AUDIT_TRAIL = 'LOCAL_KEY_ENABLE_AUDIT_TRAIL',
  LOCAL_KEY_DISABLE_AUDIT_TRAIL = 'LOCAL_KEY_DISABLE_AUDIT_TRAIL',
  REMOTE_KEY_ENABLE_AUDIT_TRAIL = 'REMOTE_KEY_ENABLE_AUDIT_TRAIL',
  REMOTE_KEY_DISABLE_AUDIT_TRAIL = 'REMOTE_KEY_DISABLE_AUDIT_TRAIL',
  REMOTE_KEY_AUTHORISATION_UPDATE = 'REMOTE_KEY_AUTHORISATION_UPDATE',
  REMOTE_KEY_VALIDITY_UPDATE = 'REMOTE_KEY_VALIDITY_UPDATE',
  REMOTE_KEY_AUDITTRAIL_REQUEST = 'REMOTE_KEY_AUDITTRAIL_REQUEST',
  REMOTE_KEY_FIRMWARE_UPGRADE = 'REMOTE_KEY_FIRMWARE_UPGRADE',
  REMOTE_KEY_SCHEDULE_UPDATE = 'REMOTE_KEY_SCHEDULE_UPDATE',
  REMOTE_KEY_PIN_VALIDATION_UPDATE = 'REMOTE_KEY_PIN_VALIDATION_UPDATE',
  AUTOMATIC_READ_AUDIT_TRAIL = 'AUTOMATIC_READ_AUDIT_TRAIL',
}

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

export enum KeyType {
  NORMAL = 'NORMAL',
  QUARTZ = 'QUARTZ',
  DYNAMIC = 'DYNAMIC',
  MECHANICAL = 'MECHANICAL',
}

export interface KeyUpdate {
  /**
   * Name can not start or end with whitespace
   * @minLength 1
   * @maxLength 100
   * @pattern ^[^\s](?:.*[^\s])?$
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

/** @example {"status":"SUCCESS","key1":{"status":"SUCCESS","uuid":"0abcdef0-9563-4a25-9026-f9ffeefc0170","marking":"1.3.31","name":"Master CKey","type":"MASTER_CKEY","bluetoothSupported":"false"},"key2":{"status":"SUCCESS","uuid":"abcdef01-9563-4a25-9026-f9ffeefc0170","marking":"1.3.31","type":"DYNAMIC","bluetoothSupported":"true"}} */
export interface LocalPdBasicInfo {
  key1?: KeyInLocalPd
  key2?: KeyInLocalPd
  /** Status for interaction with Local Pd */
  status: LocalPdOperationStatus
}

/** Status for interaction with Local Pd */
export enum LocalPdOperationStatus {
  SUCCESS = 'SUCCESS',
  NO_LOCAL_PD_SESSION = 'NO_LOCAL_PD_SESSION',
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
export enum LoginState {
  INITIATING = 'INITIATING',
  WAITING_PARING = 'WAITING_PARING',
  COMMUNICATING = 'COMMUNICATING',
  AUTHENTICATED = 'AUTHENTICATED',
  ERROR = 'ERROR',
}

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

/** Notification that has only code and severity properties, with no additional parameters. */
export interface NoParamNotification {
  /**
   * Notification code described :
   *  * `SYSTEM_IMPORT_FINISHED` - A new extension is imported and can be activated.
   *  * `SYSTEM_READY_TO_UNLOCK` - The system is locked for normal usage, please unlock the system from the administration menu.
   *  * `SYSTEM_LOCKED` - The system is locked and might currently be updated with a new factory extension.
   *  * `LICENSE_MISSING` - Please contact your CLIQ provider to get a license to start using CLIQ Web Manager.
   *  * `LICENSE_EXPIRED_SOFT` - Your CLIQ Web Manager license has expired. Please contact your CLIQ provider to renew your license to continue using the application. (soft expiration date has passed)
   *  * `LICENSE_EXPIRED_HARD` - Your CLIQ Web Manager license has expired. Please contact your CLIQ provider to renew your license; otherwise the system will be locked. (hard expiration date has passed)
   *  * `LICENSE_INCOMPATIBLE` - Your CLIQ Web Manager license is incompatible with cylinder groups. Please contact your CLIQ provider to update your license to continue using the application.
   */
  code:
    | 'SYSTEM_IMPORT_FINISHED'
    | 'SYSTEM_READY_TO_UNLOCK'
    | 'SYSTEM_LOCKED'
    | 'LICENSE_MISSING'
    | 'LICENSE_EXPIRED_SOFT'
    | 'LICENSE_EXPIRED_HARD'
    | 'LICENSE_INCOMPATIBLE'
  severity: NotificationSeverity
}

export type Notification = NoParamNotification | UpcomingSystemMaintenanceNotification

export enum NotificationSeverity {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

/** Represents state of a job */
export enum PendingUpdatesJobStatus {
  CREATED = 'CREATED',
  STARTED = 'STARTED',
  PENDING_APPROVAL = 'PENDING_APPROVAL',
}

export enum PermissionLevel {
  FULL = 'FULL',
  VIEW = 'VIEW',
  LIST = 'LIST',
  NONE = 'NONE',
}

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

export interface PlugUpdate {
  /**
   * @format uuid
   * @minLength 36
   * @maxLength 36
   */
  domainUuid: string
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

export enum PropertyManagedBy {
  ADMIN = 'ADMIN',
  TENANT = 'TENANT',
}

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

export enum PropertyStatus {
  HANDED_OUT = 'HANDED_OUT',
  IN_STOCK = 'IN_STOCK',
}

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
  properties: PropertyResult[]
}

export enum Status {
  HANDED_OUT = 'HANDED_OUT',
  IN_STOCK = 'IN_STOCK',
  LOST = 'LOST',
  BROKEN = 'BROKEN',
}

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
   * C-key certificate expiration datetime.
   * @format date-time
   */
  cKeyCertificateExpirationDateTime: string
  /**
   * C-Key marking.
   * @maxLength 255
   * @example "PR03"
   */
  cKeyMarking: string
  /** Indicates if server is integrated with Digital Content Server. */
  dcsIntegrationEnabled: boolean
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
  blockingLostKeysInNewCylindersDuringExtensionImport: boolean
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
   * Remote Service URL that will be used by Programing Devices. Usually it should be the same as generalUrl.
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
   * A time interval representation follows from the ISO 8601 representation of unbounded repeating  time intervals. Important: Time interval should be defined in the MKS timezone. The representation for a single day interval starts from 'R/-W-' prefix, then comes the day in a number format from 1 (Monday) to 7 (Sunday), then the start and the end time of the interval each beginning with the letter T so 'R/-W-5T01:39/T16:39' means Friday from 1:39 to 16:39. The representation for a multiday interval starts from 'R/-W-' prefix, then comes the start day in a number format from 1 (Monday) to 7 (Sunday), then '-', then the end day, then the start and the end time of the interval each beginning with the letter T so 'R/-W-2-6T00:00/T06:00' means from Tuesday 00:00 to Saturday 06:00.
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

/** Notification indicating that the system will enter maintenance mode on the date specified by the parameter. */
export interface UpcomingSystemMaintenanceNotification {
  /** SYSTEM_LOCK_SCHEDULED - The system will go down for maintenance in {}. Please finish your work and log out. */
  code: 'SYSTEM_LOCK_SCHEDULED'
  parameters: {
    /**
     * Specifies the datetime when the system will go down for maintenance.
     * @format date-time
     */
    maintenanceDateTime: string
  }
  /** @example "WARN" */
  severity: NotificationSeverity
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
