import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 py-20 px-6 pb-32 rounded-t-[3rem]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Info */}
            <div className="space-y-8">
                <div className="font-display text-3xl text-white font-bold">BSV Executive</div>
                <div className="space-y-4">
                    <div className="flex items-start gap-4">
                        <MapPin className="text-blue-500 shrink-0 mt-1" />
                        <p className="leading-relaxed">
                            BSV Executive Boys Hostel,<br />
                            CCQX+F58, Beside Reliance Fresh,<br />
                            Srinivasa Nagar, Ameerpet,<br />
                            Hyderabad, Telangana 500038
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Phone className="text-blue-500 shrink-0" />
                        <a href="tel:+919494662748" className="hover:text-white transition-colors">+91 9494662748</a>
                    </div>
                </div>
                
                <div className="pt-8 text-sm text-slate-500">
                    &copy; {new Date().getFullYear()} BSV Hostels. All rights reserved.<br />
                    Designed by Prudhvi.
                </div>
            </div>

            {/* Map */}
            <div className="h-[300px] w-full rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.455294578168!2d78.44477387413864!3d17.437901001423455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90c55132338d%3A0x6c6e75e11f0a8c27!2sBSV%20Executive%20Boys%20Hostel!5e0!3m2!1sen!2sin!4v1714828112838!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;