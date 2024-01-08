'use client'

import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogCloseButton,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogProps,
  As,
} from '@chakra-ui/react'
import { ReactNode, useRef } from 'react'

import { Flex } from '../flex/flex'
import { Icon } from '../icon/icon'
import { Link } from '../link/link'
import { Text } from '../text/text'

type AlertProps = {
  alertHeader?: string
  isOpen?: boolean
  onClose?: AlertDialogProps['onClose']
  onCloseComplete?: AlertDialogProps['onCloseComplete']
  icon?: As
  href?: string
  link?: string
  iconColor?: string
  children?: ReactNode
} & Omit<AlertDialogProps, 'leastDestructiveRef'>

export const Alert = ({
  alertHeader,
  isOpen = false,
  children,
  onClose,
  onCloseComplete,
  icon,
  href,
  link,
  iconColor = 'brand.800',
  ...AlertDialogProps
}: AlertProps) => {
  const cancelRef = useRef(null)

  return (
    <AlertDialog
      isOpen={isOpen}
      onClose={onClose}
      onCloseComplete={onCloseComplete}
      motionPreset="slideInBottom"
      leastDestructiveRef={cancelRef}
      {...AlertDialogProps}
    >
      <AlertDialogOverlay>
        <AlertDialogContent>
          <AlertDialogCloseButton ref={cancelRef} size="sm" />
          {alertHeader ? (
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              <Flex align="center">
                {icon ? (
                  <Icon icon={icon} mr={2} bgColor="brand.100" color={iconColor} p={1} borderRadius="full" />
                ) : null}
                <Text fontSize="2xl" fontWeight="semibold">
                  {alertHeader}
                </Text>
              </Flex>
            </AlertDialogHeader>
          ) : null}

          <AlertDialogBody>{children}</AlertDialogBody>

          {link && href ? (
            <AlertDialogFooter>
              <Flex justify="flex-start" w="full">
                <Link href={href}>
                  <Text color="brand.300">{link}</Text>
                </Link>
              </Flex>
            </AlertDialogFooter>
          ) : null}
        </AlertDialogContent>
      </AlertDialogOverlay>
    </AlertDialog>
  )
}
