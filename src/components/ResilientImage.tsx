import { useEffect, useState } from 'react';

interface ResilientImageProps {
  candidates: string[];
  fallbackSrc: string;
  alt: string;
  className?: string;
  isBrandLogo?: boolean;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  candidates,
  fallbackSrc,
  alt,
  className = '',
  isBrandLogo = false,
  loading = 'eager',
}: ResilientImageProps) {
  const [index, setIndex] = useState(0);
  const [useFallback, setUseFallback] = useState(candidates.length === 0);
  const [extraClass, setExtraClass] = useState('object-center');

  useEffect(() => {
    setIndex(0);
    setUseFallback(candidates.length === 0);
    setExtraClass('object-center');
  }, [candidates]);

  const currentSrc = useFallback ? fallbackSrc : (candidates[index] ?? fallbackSrc);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (useFallback) {
      setExtraClass('object-center');
      return;
    }

    if (
      currentSrc.includes('i.ytimg.com') &&
      currentSrc.includes('maxresdefault') &&
      img.naturalWidth <= 120
    ) {
      if (index + 1 < candidates.length) {
        setIndex((prev) => prev + 1);
      } else {
        setUseFallback(true);
      }
      return;
    }

    if (currentSrc.includes('i.ytimg.com') && currentSrc.includes('hqdefault')) {
      setExtraClass('scale-[1.36] object-center');
    } else if (
      isBrandLogo ||
      currentSrc.includes('i.ytimg.com') ||
      currentSrc.includes('1B6H4MR4HSOfFuYCSeKcytHYlKjsXLur0')
    ) {
      setExtraClass('object-center');
    } else {
      setExtraClass('object-top');
    }
  };

  const handleError = () => {
    if (useFallback) return;
    if (index + 1 < candidates.length) {
      setIndex((prev) => prev + 1);
    } else {
      setUseFallback(true);
    }
  };

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={handleLoad}
      onError={handleError}
      className={`${className} ${extraClass}`.trim()}
    />
  );
}
