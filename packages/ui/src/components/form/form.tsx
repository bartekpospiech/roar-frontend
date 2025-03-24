import { chakra, FormControlProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

type FormProps = {
  onSubmit?: FormControlProps['onSubmit']
  onReset?: () => void
  children: ReactNode
} & FormControlProps

export const Form = ({ onSubmit, onReset, children, ...FormControlProps }: FormProps): JSX.Element => (
  <chakra.form onSubmit={onSubmit} onReset={onReset} {...FormControlProps}>
    {children}
  </chakra.form>
)
