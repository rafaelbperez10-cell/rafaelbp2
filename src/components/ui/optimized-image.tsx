import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  sizes?: string;
  className?: string;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  priority = false,
  placeholder = 'empty',
  blurDataURL,
  sizes,
  className,
  onLoad,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    setIsLoaded(true);
    onLoad?.(e);
  };

  const handleError = () => {
    setHasError(true);
  };

  // Generate responsive srcSet for better mobile performance
  const generateSrcSet = (baseSrc: string) => {
    const isExternalUrl = baseSrc.startsWith('http');
    if (isExternalUrl) return undefined;
    
    const ext = baseSrc.split('.').pop();
    const baseName = baseSrc.replace(`.${ext}`, '');
    
    // Generate multiple sizes for responsive design
    const sizes = [480, 768, 1024, 1200];
    const srcSetItems = sizes
      .filter(size => size <= width)
      .map(size => `${baseName}_${size}w.webp ${size}w`)
      .concat(`${baseSrc} ${width}w`);
    
    return srcSetItems.join(', ');
  };

  // Generate WebP source for modern browsers
  const generateWebPSrc = (baseSrc: string) => {
    const isExternalUrl = baseSrc.startsWith('http');
    if (isExternalUrl) return undefined;
    
    const ext = baseSrc.split('.').pop();
    const baseName = baseSrc.replace(`.${ext}`, '');
    
    return `${baseName}.webp`;
  };

  const aspectRatio = height / width;

  return (
    <div 
      className={cn("relative overflow-hidden", className)}
      style={{ 
        width: '100%',
        aspectRatio: `${width} / ${height}`,
        maxWidth: width
      }}
    >
      {/* Placeholder/Blur */}
      {!isLoaded && placeholder === 'blur' && blurDataURL && (
        <img
          src={blurDataURL}
          alt=""
          className="absolute inset-0 w-full h-full object-cover filter blur-sm scale-110"
          aria-hidden="true"
        />
      )}
      
      {/* Loading placeholder */}
      {!isLoaded && !hasError && (
        <div 
          className="absolute inset-0 bg-muted animate-pulse"
          style={{ aspectRatio: `${width} / ${height}` }}
        />
      )}

      {/* Modern browsers: WebP with fallback */}
      <picture>
        <source 
          srcSet={generateSrcSet(generateWebPSrc(src) || src)} 
          sizes={sizes || `(max-width: 768px) 100vw, (max-width: 1200px) 50vw, ${width}px`}
          type="image/webp" 
        />
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          srcSet={generateSrcSet(src)}
          sizes={sizes || `(max-width: 768px) 100vw, (max-width: 1200px) 50vw, ${width}px`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={cn(
            "w-full h-full object-cover transition-opacity duration-300",
            isLoaded ? "opacity-100" : "opacity-0",
            hasError && "hidden"
          )}
          {...props}
        />
      </picture>

      {/* Error fallback */}
      {hasError && (
        <div className="absolute inset-0 bg-muted flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <svg 
              className="w-8 h-8 mx-auto mb-2 opacity-50" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
              />
            </svg>
            <p className="text-xs">Imagem não encontrada</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default OptimizedImage;