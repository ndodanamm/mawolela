
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-gray-400 py-16 border-t border-zinc-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">MAWOLELA <span className="text-red-600 font-normal">SECURITY</span></span>
            </div>
            <p className="text-gray-400 mb-6">
              Empowering clients through elite protection and smart surveillance. We are committed to excellence and reliability in everything we do.
            </p>
            <div className="flex gap-4">
              {['facebook', 'twitter', 'linkedin', 'instagram'].map(platform => (
                <a key={platform} href="#" className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors">
                  <span className="sr-only">{platform}</span>
                  <div className="w-5 h-5 bg-current opacity-50 rounded-full"></div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Our Services</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-red-500 transition-colors">Armed Response</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Residential Guarding</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">CCTV & Monitoring</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">K9 Patrol Units</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Corporate Security</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-red-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">AI Risk Advisor</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Legal & Privacy</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Emergency Hotline</h4>
            <p className="text-gray-400 mb-4">Available 24/7 for immediate tactical support.</p>
            <a href="tel:0800000000" className="text-3xl font-bold text-red-600 hover:text-red-500 transition-colors">
              0800 123 456
            </a>
            <div className="mt-8 p-4 bg-zinc-900 rounded-xl border border-zinc-800">
              <p className="text-xs text-gray-500 uppercase font-bold mb-1">Response Time</p>
              <p className="text-sm font-semibold text-white">Average: 4-6 Minutes</p>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-zinc-800 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Mawolela Security Services (Pty) Ltd. PSIRA Registered. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
