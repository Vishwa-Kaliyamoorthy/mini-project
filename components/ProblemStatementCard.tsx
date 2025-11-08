
import React, { useState } from 'react';
import { ProblemStatement } from '../types';
import { SparklesIcon, ClipboardIcon, CheckIcon } from './icons';

interface ProblemStatementCardProps {
  statement: ProblemStatement | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton: React.FC = () => (
  <div className="animate-pulse space-y-4">
    <div className="h-8 bg-slate-700 rounded w-3/4"></div>
    <div className="space-y-2">
      <div className="h-4 bg-slate-700 rounded"></div>
      <div className="h-4 bg-slate-700 rounded"></div>
      <div className="h-4 bg-slate-700 rounded w-5/6"></div>
    </div>
    <div className="space-y-2 pt-4">
      <div className="h-4 bg-slate-700 rounded w-1/2"></div>
      <div className="h-4 bg-slate-700 rounded w-2/3"></div>
      <div className="h-4 bg-slate-700 rounded w-1/2"></div>
    </div>
  </div>
);

const InitialState: React.FC = () => (
    <div className="text-center text-slate-400 flex flex-col items-center justify-center h-full">
        <SparklesIcon className="w-16 h-16 text-cyan-400 mb-4" />
        <h3 className="text-xl font-semibold text-slate-200">Ready to Innovate?</h3>
        <p>Fill in the fields above and let AI spark your next big idea.</p>
    </div>
);


export const ProblemStatementCard: React.FC<ProblemStatementCardProps> = ({ statement, isLoading, error }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!statement) return;
    const textToCopy = `
Title: ${statement.title}

Description: ${statement.description}

Key Challenges & Goals:
${statement.challenges.map(c => `- ${c}`).join('\n')}
    `;
    navigator.clipboard.writeText(textToCopy.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const renderContent = () => {
    if (isLoading) {
      return <LoadingSkeleton />;
    }
    if (error) {
        return (
            <div className="text-center text-red-400 flex flex-col items-center justify-center h-full">
                 <p className="font-semibold">An Error Occurred</p>
                 <p className="text-sm">{error}</p>
            </div>
        );
    }
    if (statement) {
      return (
        <div className="relative">
          <button
            onClick={handleCopy}
            className="absolute top-0 right-0 p-2 text-slate-400 hover:text-white transition-colors duration-200"
            aria-label="Copy to clipboard"
          >
            {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <ClipboardIcon className="w-5 h-5" />}
          </button>
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-300 pr-10">
            {statement.title}
          </h2>
          <p className="mt-4 text-slate-300">{statement.description}</p>
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-slate-200 mb-2">Key Challenges & Goals</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              {statement.challenges.map((challenge, index) => (
                <li key={index}>{challenge}</li>
              ))}
            </ul>
          </div>
        </div>
      );
    }
    return <InitialState />;
  };

  return (
    <div className="w-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 shadow-2xl min-h-[350px] flex flex-col justify-center transition-all duration-300">
        {renderContent()}
    </div>
  );
};
