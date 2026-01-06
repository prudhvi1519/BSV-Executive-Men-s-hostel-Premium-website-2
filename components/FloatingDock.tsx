import React from 'react';
import { Home, MapPin, Utensils, Phone, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const FloatingDock: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'hero', icon: Home, label: 'Home', action: () => scrollToSection('hero') },
    { id: 'location', icon: MapPin, label: 'Location', action: () => scrollToSection('location') },
    { id: 'food', icon: Utensils, label: 'Food', action: () => scrollToSection('food') },
    { id: 'call', icon: Phone, label: 'Call', action: () => window.open('tel:+919494662748') },
    { id: 'whatsapp', icon: MessageCircle, label: 'WhatsApp', action: () => window.open('https://wa.me/919494662748', '_blank') },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-auto">
      <div className="flex items-center gap-1 md:gap-2 p-2 rounded-2xl bg-white/80 backdrop-blur-md border border-white/20 shadow-xl shadow-slate-200/50">
        {navItems.map((item) => (
          <motion.button
            key={item.label}
            onClick={item.action}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="relative group p-3 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <item.icon size={24} className="text-slate-700 stroke-[1.5]" />
            
            {/* Tooltip */}
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap font-medium">
              {item.label}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default FloatingDock;