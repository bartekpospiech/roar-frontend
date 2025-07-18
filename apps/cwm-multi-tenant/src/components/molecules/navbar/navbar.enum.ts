import { FC } from 'react'

export enum Views {
  NAVBAR = 'navbar',
  LOGO = 'navbar.logo',
}

export type Path = {
  name: string
  path: string
  id: string
  requiredPermissions: string[]
}

export type SubPath = Omit<Path, 'path'> & {
  subPaths: Path[]
}

export type NavbarSchemaProps = {
  name: string
  id: string
  icon: FC<{ width?: number; height?: number }>
  paths: (Path | SubPath)[]
  isOpen?: boolean
  onToggle?: () => void
}[]

export type NavbarComponentProps = Omit<NavbarSchemaProps[number], 'id'>
