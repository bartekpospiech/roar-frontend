export const colorStatus = (status: string) => {
  switch (status) {
    case 'success':
      return 'green.500'
    case 'error':
      return 'red.500'
    case 'warning':
      return 'yellow.400'
    case 'info':
      return 'brand.500'
    default:
      return 'white'
  }
}
