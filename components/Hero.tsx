import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDownRight } from 'lucide-react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text Reveal
      gsap.from(".hero-line", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
        delay: 0.5
      });

      // Visual Reveal
      gsap.from(visualRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: "expo.out",
        delay: 0.8
      });
      
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={containerRef} className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-slate-100/50 rounded-full blur-3xl opacity-60" />
      </div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div ref={textRef} className="space-y-8 z-10">
          <div className="overflow-hidden">
            <h1 className="hero-line font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.1] tracking-tight text-slate-900">
              Live Executive.
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 className="hero-line font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.1] tracking-tight text-slate-400">
              Pay Standard.
            </h1>
          </div>
          
          <div className="hero-line max-w-md pt-4">
            <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
              The most hygienic men's PG in Ameerpet. <br className="hidden md:block" />
              <span className="text-blue-600 font-bold">5 minutes</span> walk to the Metro.
            </p>
          </div>

          <div className="hero-line flex gap-4 pt-4">
            <button 
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth'})}
              className="group flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-full font-semibold transition-all hover:bg-slate-800 hover:scale-105"
            >
              Book a Visit
              <ArrowDownRight className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Visual Content */}
        <div ref={visualRef} className="relative h-[400px] md:h-[600px] w-full flex items-center justify-center">
          {/* Abstract Architectural Shape */}
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10">
            <img 
              src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2069&auto=format&fit=crop" 
              alt="Executive Living Architecture" 
              className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 hover:scale-105"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl border border-white/20">
                    <p className="font-display font-semibold text-slate-900">Beside Reliance Fresh</p>
                    <p className="text-sm text-slate-500">Srinivasa Nagar, Ameerpet</p>
                </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;