
import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-black mb-2">Message Sent Successfully!</h3>
        <p className="text-slate-600 mb-8">One of our security consultants will contact you shortly.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="text-red-600 font-bold hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
          <input
            required
            type="text"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
          <input
            required
            type="tel"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all"
            placeholder="+27 00 000 0000"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
        <input
          required
          type="email"
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all"
          placeholder="john@example.com"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Service Required</label>
        <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all appearance-none bg-white">
          <option>Residential Guarding</option>
          <option>Corporate Security</option>
          <option>Armed Response</option>
          <option>Surveillance Systems</option>
          <option>Event Protection</option>
          <option>VIP Bodyguarding</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
        <textarea
          required
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all h-32 resize-none"
          placeholder="How can we help you?"
        />
      </div>
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full py-4 bg-black text-white rounded-lg font-bold hover:bg-red-700 transition-all flex items-center justify-center gap-2"
      >
        {status === 'submitting' ? 'Sending...' : 'Request Quote'}
      </button>
    </form>
  );
};

export default ContactForm;
