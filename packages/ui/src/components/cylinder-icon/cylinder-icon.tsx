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
      return <CylinderDoubleEEIcon color={color} w={w} h={h} />
    }
    if (sideA === 'ELECTRONIC' && sideB === 'MECHANICAL') {
      return <CylinderDoubleEMIcon color={color} w={w} h={h} />
    }
    if (sideA === 'MECHANICAL' && sideB === 'ELECTRONIC') {
      return <CylinderDoubleMEIcon color={color} w={w} h={h} />
    }
    return <CylinderDoubleMMIcon color={color} w={w} h={h} />
  }

  return sideA === 'ELECTRONIC' ? (
    <CylinderEIcon color={color} w={w} h={h} />
  ) : (
    <CylinderMIcon color={color} w={w} h={h} />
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
      return <CylinderEELeftIcon color={color} w={w} h={h} />
    }
    if (sideA === 'ELECTRONIC' && sideB === 'MECHANICAL') {
      return <CylinderEMElectricalIcon color={color} w={w} h={h} />
    }
    if (sideA === 'MECHANICAL' && sideB === 'ELECTRONIC') {
      return <CylinderMEMechanicalIcon color={color} w={w} h={h} />
    }
    return <CylinderMIcon color={color} w={w} h={h} />
  }

  // SIDE B
  if (sideA === 'ELECTRONIC' && sideB === 'ELECTRONIC') {
    return <CylinderEERightIcon color={color} w={w} h={h} />
  }
  if (sideA === 'ELECTRONIC' && sideB === 'MECHANICAL') {
    return <CylinderEMMechanicalIcon color={color} w={w} h={h} />
  }
  if (sideA === 'MECHANICAL' && sideB === 'ELECTRONIC') {
    return <CylinderMEElectricalIcon color={color} w={w} h={h} />
  }
  return <CylinderMIcon color={color} w={w} h={h} />
}
