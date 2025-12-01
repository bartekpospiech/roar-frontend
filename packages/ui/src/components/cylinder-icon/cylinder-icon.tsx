import {
  CylinderDoubleEEIcon,
  CylinderDoubleEMIcon,
  CylinderDoubleMEIcon,
  CylinderDoubleMMIcon,
  CylinderEELeftIcon,
  CylinderEERightIcon,
  CylinderEIcon,
  CylinderEMElectricalIcon,
  CylinderEMMechanicalIcon,
  CylinderMEElectricalIcon,
  CylinderMEMechanicalIcon,
  CylinderMIcon,
} from '@roar/icons'
import React from 'react'

export type PlugType = 'ELECTRONIC' | 'MECHANICAL'

type Side = 'LEFT' | 'RIGHT'

type CylinderIconProps = {
  doubleCylinder?: boolean
  sideA: PlugType
  sideB?: PlugType
  color?: string
  w?: number
  h?: number
}

export const CylinderIcon = ({
  doubleCylinder,
  sideA,
  sideB,
  color = 'transparent',
  w = 8,
  h = 8,
}: CylinderIconProps): React.JSX.Element => {
  if (doubleCylinder && sideB) {
    if (sideA === 'ELECTRONIC' && sideB === 'ELECTRONIC') {
      return <CylinderDoubleEEIcon color={color} w={w} h={h} data-testid="cylinder-double-EE-icon" />
    }
    if (sideA === 'ELECTRONIC' && sideB === 'MECHANICAL') {
      return <CylinderDoubleEMIcon color={color} w={w} h={h} data-testid="cylinder-double-EM-icon" />
    }
    if (sideA === 'MECHANICAL' && sideB === 'ELECTRONIC') {
      return <CylinderDoubleMEIcon color={color} w={w} h={h} data-testid="cylinder-double-ME-icon" />
    }
    return <CylinderDoubleMMIcon color={color} w={w} h={h} data-testid="cylinder-double-MM-icon" />
  }

  return sideA === 'ELECTRONIC' ? (
    <CylinderEIcon color={color} w={w} h={h} data-testid="cylinder-single-E-icon" />
  ) : (
    <CylinderMIcon color={color} w={w} h={h} data-testid="cylinder-single-M-icon" />
  )
}

export const CylinderSideIcon = ({
  side,
  sideA,
  sideB,
  color = 'transparent',
  w = 8,
  h = 8,
}: CylinderIconProps & { side: Side }): React.JSX.Element => {
  // SIDE A
  if (side === 'LEFT') {
    if (sideA === 'ELECTRONIC' && sideB === 'ELECTRONIC') {
      return <CylinderEELeftIcon color={color} w={w} h={h} data-testid="cylinder-EE-sideA-icon" />
    }
    if (sideA === 'ELECTRONIC' && sideB === 'MECHANICAL') {
      return <CylinderEMElectricalIcon color={color} w={w} h={h} data-testid="cylinder-EM-sideA-icon" />
    }
    if (sideA === 'MECHANICAL' && sideB === 'ELECTRONIC') {
      return <CylinderMEMechanicalIcon color={color} w={w} h={h} data-testid="cylinder-ME-sideA-icon" />
    }
    return <CylinderMIcon color={color} w={w} h={h} data-testid="cylinder-M-sideA-icon" />
  }

  // SIDE B
  if (sideA === 'ELECTRONIC' && sideB === 'ELECTRONIC') {
    return <CylinderEERightIcon color={color} w={w} h={h} data-testid="cylinder-EE-sideB-icon" />
  }
  if (sideA === 'ELECTRONIC' && sideB === 'MECHANICAL') {
    return <CylinderEMMechanicalIcon color={color} w={w} h={h} data-testid="cylinder-EM-sideB-icon" />
  }
  if (sideA === 'MECHANICAL' && sideB === 'ELECTRONIC') {
    return <CylinderMEElectricalIcon color={color} w={w} h={h} data-testid="cylinder-ME-sideB-icon" />
  }
  return <CylinderMIcon color={color} w={w} h={h} data-testid="cylinder-M-sideB-icon" />
}
