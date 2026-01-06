
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTERS } from './constants';
import Chapter from './components/Chapter';
import CustomCursor from './components/CustomCursor';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    if (!scrollRef.current || !containerRef.current) return;

    const chapters = gsap.utils.toArray<HTMLElement>('.chapter-section');
    
    // Create the horizontal scroll animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        snap: 1 / (chapters.length - 1),
        end: () => `+=${scrollRef.current?.offsetWidth || 0}`,
        onUpdate: (self) => {
          const progress = self.progress;
          const currentIdx = Math.round(progress * (chapters.length - 1));
          setActiveChapter(currentIdx);
        }
      }
    });

    tl.to(scrollRef.current, {
      xPercent: -100 * (chapters.length - 1),
      ease: 'none'
    });

    // Individual chapter transitions inside the timeline
    chapters.forEach((chapter, i) => {
      const title = (chapter as HTMLElement).querySelector('h2');
      const content = (chapter as HTMLElement).querySelector('p');
      
      if (title) {
        gsap.fromTo(title, 
          { x: 100, opacity: 0 },
          { 
            x: 0, 
            opacity: 1, 
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: chapter,
              containerAnimation: tl,
              start: 'left center',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="relative bg-zinc-950 text-zinc-100 overflow-hidden">
      <CustomCursor />

      {/* Fixed Navigation Header */}
      <header className="fixed top-0 left-0 w-full z-50 p-8 md:p-12 flex justify-between items-start pointer-events-none">
        <div className="pointer-events-auto">
          <h1 className="text-xl font-mono font-bold tracking-tighter hover:opacity-50 transition-opacity cursor-pointer">
            VERBUM.
          </h1>
        </div>
        
        <div className="pointer-events-auto hidden md:block">
          <nav className="flex flex-col items-end gap-2 text-right">
            {CHAPTERS.map((ch, i) => (
              <button 
                key={ch.id}
                onClick={() => {
                   // Calculate vertical scroll target based on horizontal position
                   const scrollWidth = scrollRef.current?.offsetWidth || 0;
                   const targetX = (i / (CHAPTERS.length - 1)) * scrollWidth;
                   window.scrollTo({
                      top: targetX,
                      behavior: 'smooth'
                   });
                }}
                className={`group flex items-center gap-4 text-xs font-mono uppercase tracking-[0.3em] transition-all ${activeChapter === i ? 'text-white' : 'text-zinc-600'}`}
              >
                <span className={`transition-all duration-300 ${activeChapter === i ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>{ch.title}</span>
                <span className={`w-8 h-[1px] transition-all ${activeChapter === i ? 'bg-white w-12' : 'bg-zinc-800'}`}></span>
                <span>0{i + 1}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Scroll Container */}
      <main ref={containerRef} className="h-screen w-full flex overflow-hidden">
        <div 
          ref={scrollRef} 
          className="flex h-full will-change-transform"
          style={{ width: `${CHAPTERS.length * 100}%` }}
        >
          {CHAPTERS.map((chapter, index) => (
            <Chapter key={chapter.id} data={chapter} index={index} />
          ))}
        </div>
      </main>

      {/* Footer / Progress Bar */}
      <footer className="fixed bottom-0 left-0 w-full z-50 p-8 md:p-12 flex justify-between items-end pointer-events-none">
        <div className="pointer-events-auto">
          <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">
            SCROLL TO EXPLORE THE NARRATIVE
          </p>
        </div>
        
        <div className="pointer-events-auto flex items-center gap-8">
           <div className="w-48 h-[2px] bg-zinc-800 relative hidden sm:block">
             <div 
               className="absolute top-0 left-0 h-full bg-white transition-all duration-300 ease-out"
               style={{ width: `${(activeChapter / (CHAPTERS.length - 1)) * 100}%` }}
             />
           </div>
           <p className="font-mono text-xs opacity-60">
             {Math.round((activeChapter / (CHAPTERS.length - 1)) * 100)}%
           </p>
        </div>
      </footer>

      {/* Mobile Indicator */}
      <div className="md:hidden fixed bottom-24 left-1/2 -translate-x-1/2 pointer-events-none opacity-40 animate-bounce">
         <span className="text-[10px] font-mono tracking-widest uppercase">Scroll Down</span>
      </div>
    </div>
  );
};

export default App;
