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

export type AxiosRequestHeaders = {
  [key: string]: string | null
}
