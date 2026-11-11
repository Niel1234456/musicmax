/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, ReactNode } from 'react';

interface ScrollRevealSectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
  delay?: number;
}

export const ScrollRevealSection: React.FC<ScrollRevealSectionProps> = ({
  children,
  id,
  className = '',
  direction = 'up',
  delay = 0
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.12, // Triggers when 12% of section enters viewport
        rootMargin: '0px 0px -50px 0px'
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getTransformStyle = () => {
    if (isVisible) {
      return 'translate-x-0 translate-y-0 opacity-100 scale-100';
    }

    switch (direction) {
      case 'up':
        return 'translate-y-16 opacity-0 scale-[0.97]';
      case 'down':
        return '-translate-y-16 opacity-0 scale-[0.97]';
      case 'left':
        return 'translate-x-16 opacity-0';
      case 'right':
        return '-translate-x-16 opacity-0';
      case 'fade':
      default:
        return 'opacity-0 scale-95';
    }
  };

  return (
    <div
      ref={sectionRef}
      id={id}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${getTransformStyle()} ${className}`}
    >
      {children}
    </div>
  );
};
