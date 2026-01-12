"use client";

import Image, { ImageProps } from "next/image";
import { useState, useEffect, useRef } from "react";

interface SmoothImageProps extends Omit<ImageProps, "onLoad"> {
  wrapperClassName?: string;
}

export default function SmoothImage({
  wrapperClassName = "",
  className = "",
  alt,
  ...props
}: SmoothImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Check if image is already cached/loaded on mount
  useEffect(() => {
    if (imgRef.current?.complete) {
      setIsLoaded(true);
    }
  }, []);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {/* Skeleton loader */}
      {!isLoaded && (
        <div className="absolute inset-0 image-loading rounded-inherit" />
      )}
      
      <Image
        ref={imgRef}
        {...props}
        alt={alt}
        className={`${className} transition-all duration-500 ease-out ${
          isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
        }`}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
}
