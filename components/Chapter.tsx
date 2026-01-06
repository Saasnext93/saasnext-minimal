
import React, { useEffect, useRef } from 'react';
import { ChapterData } from '../types';
import { gsap } from 'gsap';

interface ChapterProps {
  data: ChapterData;
  index: number;
}

const Chapter: React.FC<ChapterProps> = ({ data, index }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Internal animations that happen as this section comes into view
      // Note: Parent handles the main horizontal scroll, this handles entrance effects
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'left center',
          containerAnimation: gsap.getProperty('#scroll-container', 'x') as any, // This is tricky in React, handled via parent's timeline usually
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const renderLayout = () => {
    switch (data.layout) {
      case 'split':
        return (
          <div className="flex flex-col md:flex-row w-full h-full items-center justify-between px-10 md:px-24 gap-12">
            <div className="flex-1">
              <h2 ref={titleRef} className={`text-6xl md:text-9xl font-serif font-black tracking-tighter leading-none ${data.theme.accent}`}>
                {data.title}
              </h2>
              <p className="mt-4 font-mono text-sm opacity-60 uppercase tracking-widest">{data.subtitle}</p>
            </div>
            <div ref={contentRef} className="flex-1">
              <p className="text-xl md:text-3xl font-light leading-relaxed max-w-xl">
                {data.content}
              </p>
            </div>
          </div>
        );
      case 'flow':
        return (
          <div className="flex flex-col items-center justify-center h-full px-10 text-center">
            <div className="overflow-hidden mb-8">
               <h2 ref={titleRef} className={`text-8xl md:text-[14rem] font-serif italic font-bold leading-none ${data.theme.text}`}>
                {data.title}
              </h2>
            </div>
            <div className="max-w-4xl">
               <p className="text-2xl md:text-5xl font-medium tracking-tight leading-tight">
                 {data.content.split(' ').map((word, i) => (
                   <span key={i} className={`inline-block mr-3 transition-colors duration-700 hover:${data.theme.accent}`}>
                     {word}
                   </span>
                 ))}
               </p>
            </div>
          </div>
        );
      default: // center
        return (
          <div className="flex flex-col items-center justify-center h-full text-center px-10">
            <p className="font-mono text-xs md:text-sm mb-6 opacity-40 uppercase tracking-[0.5em]">{data.subtitle}</p>
            <h2 ref={titleRef} className={`text-7xl md:text-[12rem] font-black tracking-tighter leading-none mb-10 ${data.theme.text}`}>
              {data.title}
            </h2>
            <p className="text-lg md:text-2xl font-light max-w-2xl opacity-80 leading-relaxed italic font-serif">
              "{data.content}"
            </p>
          </div>
        );
    }
  };

  return (
    <section 
      ref={containerRef}
      className={`chapter-section relative min-w-full h-screen flex-shrink-0 ${data.theme.bg} ${data.theme.text} overflow-hidden`}
    >
      {/* Dynamic Background Element */}
      <div className="absolute inset-0 opacity-5 pointer-events-none select-none overflow-hidden flex items-center justify-center">
        <span className="text-[40vw] font-black tracking-tighter whitespace-nowrap">
          {data.title}
        </span>
      </div>
      
      {/* Main Content Area */}
      <div className="relative z-10 w-full h-full">
        {renderLayout()}
      </div>

      {/* Chapter Number */}
      <div className="absolute bottom-12 left-12 font-mono text-sm flex items-center gap-4">
        <span className="w-12 h-[1px] bg-current opacity-30"></span>
        <span className="opacity-50">0{index + 1}</span>
      </div>
    </section>
  );
};

export default Chapter;
