import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, UtensilsCrossed, CalendarCheck } from 'lucide-react';

const FoodMenu: React.FC = () => {
  return (
    <section id="food" className="py-32 px-6 bg-orange-50/50">
      <div className="container mx-auto">
        
        <div className="text-center mb-16">
            <span className="text-orange-600 font-bold tracking-wider uppercase text-sm mb-2 block">The BSV Kitchen</span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-slate-900 mb-6">Food That Feels Like Home.</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">We don't outsource. Our in-house chefs prepare fresh, hygienic meals daily.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Highlight Feature */}
            <motion.div 
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl border border-orange-100 shadow-xl shadow-orange-100/50 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Briefcase size={120} className="text-orange-500" />
                </div>
                <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-6 text-orange-600">
                    <Briefcase size={24} />
                </div>
                <h3 className="font-display text-2xl font-bold mb-4">Morning Carrier Service</h3>
                <p className="text-slate-600 mb-6">Ideally suited for employees. Grab your hot lunch box before you leave for work.</p>
                <ul className="space-y-2">
                    <li className="flex items-center text-sm text-slate-500">
                        <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                        Ready by 8:30 AM
                    </li>
                    <li className="flex items-center text-sm text-slate-500">
                        <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                        Freshly Packed
                    </li>
                </ul>
            </motion.div>

            {/* Weekly Specials */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div 
                     whileHover={{ scale: 1.02 }}
                     className="bg-gradient-to-br from-orange-500 to-red-500 p-8 rounded-3xl text-white shadow-lg"
                >
                    <div className="flex items-start justify-between mb-8">
                         <div>
                            <h3 className="font-display text-2xl font-bold">Sunday Feast</h3>
                            <p className="text-white/80 text-sm">Every Weekend</p>
                         </div>
                         <UtensilsCrossed size={32} />
                    </div>
                    <div className="text-4xl font-display font-bold mb-2">Bagara Rice</div>
                    <div className="text-xl opacity-90">& Chicken Curry</div>
                </motion.div>

                <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-slate-100 rounded-lg">
                            <CalendarCheck className="text-slate-700" size={24} />
                        </div>
                        <h3 className="font-display text-xl font-bold">Protein Power</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                            <span className="font-medium text-slate-900">Non-Veg</span>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">2x Week</span>
                        </div>
                        <div className="flex justify-between items-center pb-3">
                            <span className="font-medium text-slate-900">Eggs</span>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">2x Week</span>
                        </div>
                    </div>
                </motion.div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default FoodMenu;