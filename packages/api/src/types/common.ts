export type LoginUrlProps = {
  operatingCompanyCode: string
  systemName: string
  cKeyMarking: string
}

export enum Methods {
  get = 'GET',
  post = 'POST',
  put = 'PUT',
  patch = 'PATCH',
  delete = 'DELETE',
}

export type Cylinder = {
  uuid: string
  doubleCylinder: boolean | null
  typeSideA: string | null
  typeSideB: string | null
  marking: string
  name: string
  location: string | null
  group: string | null
  status: string
  pendingUpdates: boolean | null
};
