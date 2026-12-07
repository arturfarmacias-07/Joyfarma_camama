import React, { useId } from 'react';
import type { ProductCrop } from '../data/pharmacy';

interface ProductCropImageProps {
  crop: ProductCrop;
  alt: string;
  className?: string;
}

export const ProductCropImage: React.FC<ProductCropImageProps> = ({
  crop,
  alt,
  className = 'w-full h-full',
}) => {
  const clipId = useId();

  return (
    <svg
      viewBox={`${crop.x} ${crop.y} ${crop.w} ${crop.h}`}
      preserveAspectRatio="xMidYMid meet"
      className={className}
      role="img"
      aria-label={alt}
    >
      <defs>
        <clipPath id={clipId}>
          {crop.clipPolygon ? (
            <polygon points={crop.clipPolygon} />
          ) : (
            <rect x={crop.x} y={crop.y} width={crop.w} height={crop.h} />
          )}
        </clipPath>
      </defs>
      <rect
        x={crop.x}
        y={crop.y}
        width={crop.w}
        height={crop.h}
        fill="#FFFFFF"
      />
      <image
        href={crop.sheetPath}
        x={0}
        y={0}
        width={crop.sheetWidth}
        height={crop.sheetHeight}
        clipPath={`url(#${clipId})`}
      />
    </svg>
  );
};
