
import React, { useState } from 'react';
import { getSmartRiskAssessment } from '../services/geminiService';
import { RiskAssessment } from '../types';

const SecurityAdvisor: React.FC = () => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [assessment, setAssessment] = useState<RiskAssessment | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setLoading(true);
    try {
      const result = await getSmartRiskAssessment(description);
      setAssessment(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 shadow-2xl">
      {!assessment ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">
              Property Description & Concerns
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., I live in a suburban area with low street lighting. My main gate is manually operated and I have no perimeter cameras..."
              className="w-full h-40 bg-black border border-zinc-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-red-600 outline-none transition-all resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !description.trim()}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all ${
              loading 
                ? 'bg-zinc-800 text-gray-500 cursor-not-allowed' 
                : 'bg-red-600 text-white hover:bg-red-700'
            }`}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing Security Profile...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
                Generate Risk Assessment
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">Assessment Results</h3>
            <button 
              onClick={() => { setAssessment(null); setDescription(''); }}
              className="text-gray-500 hover:text-white text-sm"
            >
              Start Over
            </button>
          </div>
          
          <div className={`p-4 rounded-xl flex items-center gap-4 ${
            assessment.level === 'High' ? 'bg-red-500/20 text-red-500 border border-red-500/30' :
            assessment.level === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
            'bg-green-500/20 text-green-400 border border-green-500/30'
          }`}>
            <div className={`w-3 h-3 rounded-full animate-pulse ${
              assessment.level === 'High' ? 'bg-red-600' :
              assessment.level === 'Medium' ? 'bg-yellow-500' :
              'bg-green-500'
            }`}></div>
            <span className="font-bold uppercase tracking-widest text-sm">Risk Level: {assessment.level}</span>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-500 uppercase mb-2">Analysis Summary</h4>
            <p className="text-gray-200 leading-relaxed italic border-l-2 border-red-600 pl-4">
              "{assessment.summary}"
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-500 uppercase mb-3">Key Recommendations</h4>
            <ul className="space-y-3">
              {assessment.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <span className="w-6 h-6 bg-zinc-800 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-red-500">
                    {i + 1}
                  </span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-zinc-800">
            <a 
              href="#contact"
              className="w-full bg-red-600 text-white py-3 rounded-xl font-bold block text-center hover:bg-red-700 transition-colors"
            >
              Consult with a Specialist
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default SecurityAdvisor;
