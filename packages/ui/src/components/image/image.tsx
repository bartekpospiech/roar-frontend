import { Image as ChakraImage, ImageProps as ChakraImageProps } from '@chakra-ui/react'

type ImageProps = {
  alt: string
  width?: number
  height?: number
  fill?: boolean
  fallback?: string
} & ChakraImageProps

export const Image = ({
  src,
  alt,
  width,
  height,
  fill,
  fallback,
  onLoad,
  onError,
  ...ChakraImageProps
}: ImageProps): JSX.Element => (
  <ChakraImage
    src={src}
    alt={alt}
    width={width}
    height={height}
    fill={fill}
    fallback={fallback}
    onLoad={onLoad}
    onError={onError}
    {...ChakraImageProps}
  />
)
