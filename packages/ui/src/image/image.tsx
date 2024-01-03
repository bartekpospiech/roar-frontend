import * as NextImage from 'next/image'

type ImageProps = {
  src: NextImage.ImageProps['src']
  alt: string
  width?: number
  height?: number
  placeholder?: NextImage.ImageProps['placeholder']
  quality?: NextImage.ImageProps['quality']
  fill?: NextImage.ImageProps['fill']
  onLoad?: NextImage.ImageProps['onLoad']
  onError?: NextImage.ImageProps['onError']
}

export const Image = ({ src, alt, width, height, placeholder, quality, fill, onLoad, onError }: ImageProps) => (
  <NextImage.default
    src={src}
    alt={alt}
    width={width}
    height={height}
    placeholder={placeholder}
    quality={quality}
    fill={fill}
    onLoad={onLoad}
    onError={onError}
  />
)
