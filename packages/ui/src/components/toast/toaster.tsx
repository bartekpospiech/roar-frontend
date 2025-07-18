import { Toaster as ChakraToaster, createToaster, Toast } from '@chakra-ui/react'

import { Portal } from '../portal/portal'
import { Spinner } from '../spinner/spinner'
import { Stack } from '../stack/stack'

export const toaster: ReturnType<typeof createToaster> = createToaster({
  placement: 'top-end',
  pauseOnPageIdle: true,
  duration: 5000,
  offsets: {
    left: '0px',
    right: '10px',
    top: '70px',
    bottom: '0px',
  },
})

export const Toaster = () => (
  <Portal>
    <ChakraToaster toaster={toaster} insetInline={{ mdDown: '4' }} data-testid="chakra-toaster">
      {toast => (
        <Toast.Root width={{ md: 'sm' }}>
          {toast.type === 'loading' ? <Spinner size="sm" color="blue.solid" /> : <Toast.Indicator />}
          <Stack gap="1" flex="1" maxWidth="100%">
            {toast.title && <Toast.Title>{toast.title}</Toast.Title>}
            {toast.description && <Toast.Description>{toast.description}</Toast.Description>}
          </Stack>
          {toast.action && <Toast.ActionTrigger>{toast.action.label}</Toast.ActionTrigger>}
          {toast.meta?.closable && <Toast.CloseTrigger />}
        </Toast.Root>
      )}
    </ChakraToaster>
  </Portal>
)
