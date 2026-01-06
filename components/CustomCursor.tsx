
import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useEffect(() => {
    gsap.to('.cursor-outer', {
      x: position.x,
      y: position.y,
      duration: 0.5,
      ease: 'power3.out'
    });
    gsap.to('.cursor-inner', {
      x: position.x,
      y: position.y,
      duration: 0.1,
      ease: 'power3.out'
    });
  }, [position]);

  return (
    <>
      <div className={`cursor-outer fixed top-0 left-0 w-8 h-8 border border-white rounded-full pointer-events-none z-[9999] mix-blend-difference -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ${isPointer ? 'scale-150 bg-white' : 'scale-100'}`} />
      <div className="cursor-inner fixed top-0 left-0 w-1 h-1 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference -translate-x-1/2 -translate-y-1/2" />
    </>
  );
};

export default CustomCursor;
