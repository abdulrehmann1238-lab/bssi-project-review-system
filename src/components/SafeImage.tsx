import React, { useState } from 'react';
import { FALLBACK_PROJECT_IMAGE } from '../data/projects';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({ src, alt, className = '', ...rest }) => {
  const [imgSrc, setImgSrc] = useState(src);

  React.useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (imgSrc !== FALLBACK_PROJECT_IMAGE) {
          setImgSrc(FALLBACK_PROJECT_IMAGE);
        }
      }}
      {...rest}
    />
  );
};
