import React from 'react';
import { Check } from 'lucide-react';
import { PricingCardProps } from '../types';

const PriceCard: React.FC<PricingCardProps> = ({ sharing, price, badge, features, recommended }) => (
  <div className={`relative p-8 rounded-3xl border transition-all duration-300 flex flex-col h-full
    ${recommended 
        ? 'bg-slate-900 text-white border-slate-800 shadow-2xl scale-105 z-10' 
        : 'bg-white text-slate-900 border-slate-200 hover:border-blue-200 hover:shadow-xl'
    }`}
  >
    {badge && (
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full text-xs font-bold tracking-wide uppercase
            ${recommended ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'}
        `}>
            {badge}
        </div>
    )}

    <div className="mb-8 text-center">
        <h3 className="text-lg font-medium opacity-80 mb-2">{sharing} Sharing</h3>
        <div className="flex items-baseline justify-center gap-1">
            <span className="text-sm opacity-60">₹</span>
            <span className="text-5xl font-display font-bold">{price}</span>
            <span className="text-sm opacity-60">/mo</span>
        </div>
    </div>

    <ul className="space-y-4 mb-8 flex-1">
        {features.map((feat, i) => (
            <li key={i} className="flex items-center gap-3 text-sm">
                <div className={`rounded-full p-1 ${recommended ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                    <Check size={12} />
                </div>
                <span className="opacity-90">{feat}</span>
            </li>
        ))}
    </ul>

    <button 
        onClick={() => window.open('https://wa.me/919494662748?text=Hi, I am interested in the ' + sharing + ' sharing room.', '_blank')}
        className={`w-full py-4 rounded-xl font-bold transition-transform active:scale-95
            ${recommended 
                ? 'bg-white text-slate-900 hover:bg-slate-100' 
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
    >
        Book Slot
    </button>
  </div>
);

const Pricing: React.FC = () => {
    const commonFeatures = [
        "3 Times Homely Food",
        "High-Speed WiFi",
        "Daily Maintenance",
        "Geyser & Mineral Water",
        "Washing Machine"
    ];

  return (
    <section id="pricing" className="py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6">Transparent Pricing.</h2>
            <p className="text-slate-500">No hidden charges. What you see is what you pay.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-center">
            
            <PriceCard 
                sharing={5} 
                price={6300} 
                badge="Budget Choice"
                features={commonFeatures} 
            />

            <PriceCard 
                sharing={4} 
                price={6600} 
                badge="Most Popular"
                features={[...commonFeatures, "Personal Locker"]}
                recommended
            />

            <PriceCard 
                sharing={3} 
                price={7000} 
                badge="Executive"
                features={[...commonFeatures, "Personal Locker", "Attached Washroom"]} 
            />

        </div>
      </div>
    </section>
  );
};

export default Pricing;