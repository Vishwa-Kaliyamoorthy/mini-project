
import React, { useState, useCallback } from 'react';
import { ProblemStatement } from './types';
import { DOMAINS, TECHNOLOGIES } from './constants';
import { generateProblemStatement } from './services/geminiService';
import { ProblemStatementCard } from './components/ProblemStatementCard';
import { SparklesIcon } from './components/icons';

const App: React.FC = () => {
  const [domain, setDomain] = useState<string>(DOMAINS[0]);
  const [technology, setTechnology] = useState<string>(TECHNOLOGIES[0]);
  const [keyword, setKeyword] = useState<string>('');
  const [problemStatement, setProblemStatement] = useState<ProblemStatement | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setProblemStatement(null);

    try {
      const result = await generateProblemStatement(domain, technology, keyword);
      setProblemStatement(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [domain, technology, keyword]);

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_500px_at_50%_200px,#3e9c9c44,transparent)] -z-1"></div>
      
      <header className="text-center mb-8 md:mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-400">
          AI Hackathon Idea Generator
        </h1>
        <p className="text-slate-400 mt-2 max-w-2xl">
          Fuel your next project with a spark of genius. Select your interests and let our AI craft the perfect challenge for you.
        </p>
      </header>

      <main className="w-full max-w-4xl mx-auto space-y-8">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 shadow-2xl">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="domain" className="block text-sm font-medium text-slate-300 mb-2">Domain</label>
              <select
                id="domain"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
              >
                {DOMAINS.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            
            <div>
              <label htmlFor="technology" className="block text-sm font-medium text-slate-300 mb-2">Technology</label>
              <select
                id="technology"
                value={technology}
                onChange={(e) => setTechnology(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
              >
                {TECHNOLOGIES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label htmlFor="keyword" className="block text-sm font-medium text-slate-300 mb-2">Keyword (Optional)</label>
              <input
                type="text"
                id="keyword"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g., for students"
                className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
              />
            </div>
            
            <div className="md:col-span-3">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full relative inline-flex items-center justify-center rounded-md bg-cyan-500 px-6 py-3 text-lg font-semibold text-white overflow-hidden shadow-lg transition-all duration-300 ease-in-out hover:scale-105 active:scale-100 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                 <span className="absolute h-0 w-0 rounded-full bg-cyan-600 transition-all duration-500 ease-out group-hover:h-56 group-hover:w-56"></span>
                 <span className="relative flex items-center gap-2">
                  {isLoading ? 'Generating...' : 'Generate Problem Statement'}
                  {!isLoading && <SparklesIcon className="w-5 h-5" />}
                 </span>
              </button>
            </div>
          </form>
        </div>

        <ProblemStatementCard statement={problemStatement} isLoading={isLoading} error={error} />
      </main>
    </div>
  );
};

export default App;
