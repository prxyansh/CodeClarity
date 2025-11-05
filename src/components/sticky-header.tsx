'use client';

import { useEffect, useState } from 'react';
import { BrainCircuit, Sparkles } from 'lucide-react';

export function StickyHeader() {
  const [isHidden, setIsHidden] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger loading animation
    const timer = setTimeout(() => setIsLoaded(true), 50);
    
    const handleScroll = () => {
  const baseCountsElement = document.getElementById('base-counts-section');
      if (!baseCountsElement) return;

      const rect = baseCountsElement.getBoundingClientRect();
      // Hide header when base counts section reaches the top (with some offset for header height)
  // Adjust threshold to match reduced header height
  setIsHidden(rect.top <= 96);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <header 
      className={`glass border-b shadow-lg sticky top-0 z-50 backdrop-blur-xl bg-card/80 transition-all duration-500 ${
        isHidden ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex flex-col items-center gap-2">
          <div 
            className={`flex items-center gap-3 group transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-sm scale-95'
            }`}
          >
            <BrainCircuit className="w-8 h-8 md:w-10 md:h-10 text-primary group-hover:scale-110 transition-transform duration-300" />
            <h1 className="text-3xl md:text-4xl font-headline font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              CodeClarity
            </h1>
            <Sparkles className="w-5 h-5 text-accent animate-pulse" />
          </div>
          <p 
            className={`text-muted-foreground text-sm md:text-base max-w-2xl text-center leading-relaxed transition-all duration-1000 delay-200 ease-out ${
              isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'
            }`}
          >
            A developer-focused tool to parse C source code, calculate Halstead complexity metrics, and provide clear, visual reports to improve code quality.
          </p>
        </div>
      </div>
    </header>
  );
}
