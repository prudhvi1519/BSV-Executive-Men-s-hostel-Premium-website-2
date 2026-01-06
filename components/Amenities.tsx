import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Sparkles, ShieldCheck, Zap, Shirt } from 'lucide-react';
import { AmenityCardProps } from '../types';

const AmenityCard: React.FC<AmenityCardProps> = ({ title, description, icon: Icon, className, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ scale: 1.02 }}
    className={`p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 flex flex-col justify-between ${className}`}
  >
    <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm mb-6">
        <Icon className="text-blue-600" size={28} />
    </div>
    <div>
        <h3 className="font-display text-xl font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const Amenities: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="container mx-auto">
        <div className="mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6">Executive Living.</h2>
            <p className="text-slate-500 max-w-xl text-lg">Every detail is designed to make your stay productive and comfortable. No compromises.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[minmax(250px,auto)]">
            
            {/* Card 1: Large Feature */}
            <AmenityCard 
                title="High-Speed WiFi" 
                description="Enterprise grade connectivity for seamless WFH and streaming. 100Mbps+ guaranteed."
                icon={Wifi}
                className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-blue-50 to-slate-50"
                delay={0.1}
            />

            {/* Card 2 */}
            <AmenityCard 
                title="Hygiene First" 
                description="Daily room cleaning and monthly deep cleaning services."
                icon={Sparkles}
                className="md:col-span-2"
                delay={0.2}
            />

             {/* Card 3 */}
            <AmenityCard 
                title="Security" 
                description="24/7 CCTV Surveillance and personal lockers for your valuables."
                icon={ShieldCheck}
                className="md:col-span-1"
                delay={0.3}
            />

             {/* Card 4 */}
            <AmenityCard 
                title="Comfort" 
                description="Hot water geysers and Lift facility available."
                icon={Zap}
                className="md:col-span-1"
                delay={0.4}
            />

             {/* Card 5 */}
             <AmenityCard 
                title="Laundry" 
                description="Washing machines available for all residents."
                icon={Shirt}
                className="md:col-span-2"
                delay={0.5}
            />

        </div>
      </div>
    </section>
  );
};

export default Amenities;