import { AlertRootProps, Alert as ChakraAlert } from '@chakra-ui/react'

interface AlertProps extends AlertRootProps {
  title: string
  description?: string
  icon?: React.ReactNode | React.JSX.Element
}

export const Alert = (props: AlertProps) => {
  const { title, description = null, icon, ...rest } = props
  return (
    <ChakraAlert.Root {...rest}>
      <ChakraAlert.Indicator>{icon}</ChakraAlert.Indicator>
      <ChakraAlert.Content>
        <ChakraAlert.Title>{title}</ChakraAlert.Title>
        {description && <ChakraAlert.Description>{description}</ChakraAlert.Description>}
      </ChakraAlert.Content>
    </ChakraAlert.Root>
  )
}
