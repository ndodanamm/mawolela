
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2000&auto=format&fit=crop"
          alt="Security professional"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-red-600/20 backdrop-blur-sm text-red-500 px-4 py-2 rounded-full mb-6 border border-red-500/30">
            <span className="flex h-2 w-2 rounded-full bg-red-600 animate-pulse"></span>
            <span className="text-xs font-bold tracking-widest uppercase">Certified Professional Security</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Protecting Your World With <span className="text-red-600">Unmatched Vigilance</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-xl">
            Mawolela Security Services provides elite guarding, rapid armed response, and intelligent surveillance solutions for the modern age.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#services"
              className="px-8 py-4 bg-red-600 text-white rounded-lg font-bold text-center hover:bg-red-700 transition-all transform hover:-translate-y-1 shadow-xl shadow-red-900/40"
            >
              Our Solutions
            </a>
            <a
              href="#ai-advisor"
              className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-lg font-bold text-center hover:bg-white/20 transition-all backdrop-blur-sm"
            >
              Free Risk Assessment
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-10 max-w-2xl">
            <div>
              <div className="text-3xl font-bold text-red-600 mb-1">24/7</div>
              <div className="text-sm text-gray-400">Rapid Response</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">500+</div>
              <div className="text-sm text-gray-400">Trained Officers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">15yr</div>
              <div className="text-sm text-gray-400">Industry Experience</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
