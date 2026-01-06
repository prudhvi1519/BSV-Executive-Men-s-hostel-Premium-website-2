import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, TrainFront } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const LocationMap: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const centerNodeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Path Animation
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });

        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 2,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 80%",
            toggleActions: "play none none reverse"
          }
        });
      }

      // Pulse Animation for Center Node
      gsap.to(centerNodeRef.current, {
        boxShadow: "0 0 0 20px rgba(37, 99, 235, 0)",
        repeat: -1,
        duration: 1.5,
        ease: "power1.out"
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="location" ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-4">Prime Connectivity</h2>
            <p className="text-slate-500 text-lg">Located strategically between two major metro hubs.</p>
        </div>

        {/* Metro Map Visualization */}
        <div className="relative h-[300px] md:h-[400px] w-full max-w-4xl mx-auto flex items-center justify-between mt-12">
            
            {/* Connecting Lines SVG */}
            <svg className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none overflow-visible">
                {/* A curved path connecting Left - Center - Right */}
                {/* Using a cubic bezier for smooth metro style lines */}
                <path 
                    ref={pathRef}
                    d="M 50 200 C 200 200, 300 200, 50% 200 C 700 200, 800 200, 95% 200" 
                    fill="none" 
                    stroke="#CBD5E1" 
                    strokeWidth="8"
                    strokeLinecap="round"
                    className="hidden md:block"
                />
                {/* Mobile Path (Vertical or simplified) - Keeping simple horizontal for responsive SVG scaling */}
                <path 
                    d="M 20 200 L 98% 200" 
                    fill="none" 
                    stroke="#E2E8F0" 
                    strokeWidth="8"
                    strokeLinecap="round"
                    className="md:hidden"
                />
                 <path 
                    ref={pathRef}
                    d="M 20 200 L 98% 200" 
                    fill="none" 
                    stroke="#3B82F6" 
                    strokeWidth="8"
                    strokeLinecap="round"
                    className="md:hidden"
                />
                
                {/* The animated colored overlay path for Desktop */}
                <path 
                    ref={pathRef}
                    d="M 50 200 C 200 200, 300 200, 50% 200 C 700 200, 800 200, 95% 200" 
                    fill="none" 
                    stroke="#2563EB" 
                    strokeWidth="8"
                    strokeLinecap="round"
                    className="hidden md:block"
                />
            </svg>

            {/* Left Node */}
            <div className="relative z-10 flex flex-col items-center gap-4 group">
                <div className="w-16 h-16 bg-white border-4 border-slate-300 rounded-full flex items-center justify-center shadow-lg group-hover:border-slate-800 transition-colors">
                    <TrainFront className="text-slate-500 w-8 h-8" />
                </div>
                <div className="text-center bg-white/80 backdrop-blur p-2 rounded-lg">
                    <h3 className="font-display font-semibold text-lg">SR Nagar Metro</h3>
                    <p className="text-sm text-slate-500">5 Mins Walk</p>
                </div>
            </div>

            {/* Center Node (Hostel) */}
            <div className="relative z-10 flex flex-col items-center gap-4 -mt-12 md:-mt-0">
                 {/* Pulse Badge */}
                <div className="absolute -top-12 bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                    You are here
                </div>

                <div 
                    ref={centerNodeRef}
                    className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/50 border-8 border-white"
                >
                    <div className="text-white font-display font-bold text-2xl">BSV</div>
                </div>
                <div className="text-center bg-white/90 backdrop-blur border border-blue-100 p-4 rounded-xl shadow-xl">
                    <h3 className="font-display font-bold text-xl text-blue-900">BSV Executive</h3>
                    <p className="text-sm text-slate-500 font-medium">Beside Reliance Fresh</p>
                </div>
            </div>

            {/* Right Node */}
            <div className="relative z-10 flex flex-col items-center gap-4 group">
                 <div className="w-16 h-16 bg-white border-4 border-slate-300 rounded-full flex items-center justify-center shadow-lg group-hover:border-slate-800 transition-colors">
                    <TrainFront className="text-slate-500 w-8 h-8" />
                </div>
                 <div className="text-center bg-white/80 backdrop-blur p-2 rounded-lg">
                    <h3 className="font-display font-semibold text-lg">Ameerpet Metro</h3>
                    <p className="text-sm text-slate-500">5 Mins Walk</p>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default LocationMap;