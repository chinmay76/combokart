
'use client';

import { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

type ScrollAnimatorProps = {
  children: React.ReactNode;
  className?: string;
};

export function ScrollAnimator({ children, className }: ScrollAnimatorProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger if the element is intersecting and not already visible
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          observer.unobserve(element); // Stop observing after it's visible
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px', // Trigger a little before it's fully in view
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [isVisible]);

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-in-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
        className
      )}
    >
      {children}
    </div>
  );
}
