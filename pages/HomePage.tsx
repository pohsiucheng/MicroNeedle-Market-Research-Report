
import React, { useState, useMemo } from 'react';
import { COMPANIES, REFERENCES } from '../data';
import { FilterState, BusinessModel, TargetAudience, Company } from '../types';
import CompanyCard from '../components/CompanyCard';
import MarketChart from '../components/MarketChart';
import ComparisonTool from '../components/ComparisonTool';
import { getMarketInsights } from '../services/gemini';

const HomePage: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    model: 'all',
    audience: 'all',
    sort: 'rank'
  });
  
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isComparing, setIsComparing] = useState(false);
  const [insightTopic, setInsightTopic] = useState('');
  const [insight, setInsight] = useState('');
  const [loadingInsight, setLoadingInsight] = useState(false);

  const filteredCompanies = useMemo(() => {
    return COMPANIES.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(filters.search.toLowerCase());
      const matchModel = filters.model === 'all' || c.businessModel === filters.model;
      const matchAudience = filters.audience === 'all' || c.targetAudience.includes(filters.audience as TargetAudience);
      return matchSearch && matchModel && matchAudience;
    }).sort((a, b) => {
      if (filters.sort === 'rank') return a.rank - b.rank;
      if (filters.sort === 'price') return b.equipmentPrice - a.equipmentPrice;
      if (filters.sort === 'revenue') return b.revenue - a.revenue;
      return 0;
    });
  }, [filters]);

  const toggleCompare = (id: string) => {
    setCompareIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id].slice(-4)
    );
  };

  const handleFetchInsight = async () => {
    if (!insightTopic) return;
    setLoadingInsight(true);
    const res = await getMarketInsights(insightTopic);
    setInsight(res || "Error generating insight.");
    setLoadingInsight(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="bg-gradient-to-r from-[#1E3A8A] to-[#3B82F6] rounded-3xl p-8 lg:p-16 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
              Global Electric Microneedle <br/>
              <span className="text-accent-green">Industry Report 2024</span>
            </h2>
            <p className="text-lg text-blue-100 mb-10 leading-relaxed">
              Explore deep insights into the top 10 manufacturing giants shaping the future of skin rejuvenation and transdermal delivery.
            </p>
            <div className="flex space-x-4">
              <a href="#market-stats" className="bg-accent-green hover:bg-[#059669] text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg text-center">
                View Market Share
              </a>
              <button onClick={() => setIsComparing(true)} className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-xl font-bold backdrop-blur-sm transition-all">
                Compare {compareIds.length} Selected
              </button>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/5 skew-x-12 transform translate-x-1/2 -z-0"></div>
        </div>
      </section>

      {/* AI Insights Section */}
      <section className="mb-16">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-start">
          <div className="flex-grow w-full">
            <h3 className="text-lg font-bold text-deep-blue mb-4 flex items-center">
              <span className="mr-2">✨</span> AI Market Insight Generator
            </h3>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Ask about industry trends, e.g., 'The rise of RF microneedling'..." 
                className="flex-grow p-3 border rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-deep-blue"
                value={insightTopic}
                onChange={(e) => setInsightTopic(e.target.value)}
              />
              <button 
                onClick={handleFetchInsight}
                disabled={loadingInsight}
                className="bg-deep-blue text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-800 transition-colors disabled:opacity-50"
              >
                {loadingInsight ? 'Analysing...' : 'Generate'}
              </button>
            </div>
            {insight && (
              <div className="mt-6 p-6 bg-blue-50 rounded-xl text-blue-900 leading-relaxed border border-blue-100 animate-in fade-in duration-500 whitespace-pre-wrap">
                {insight}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="mb-16">
        <div className="flex flex-col lg:flex-row justify-between items-center mb-10 gap-6">
          <div className="relative w-full lg:w-96">
            <input 
              type="text" 
              placeholder="Search manufacturers..." 
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-deep-blue transition-all"
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <div className="flex flex-wrap gap-4 items-center justify-center lg:justify-end w-full">
            <select 
              className="p-3 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none shadow-sm"
              value={filters.model}
              onChange={(e) => setFilters({...filters, model: e.target.value})}
            >
              <option value="all">All Models</option>
              {Object.values(BusinessModel).map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <select 
              className="p-3 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none shadow-sm"
              value={filters.audience}
              onChange={(e) => setFilters({...filters, audience: e.target.value})}
            >
              <option value="all">All Audiences</option>
              {Object.values(TargetAudience).map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <select 
              className="p-3 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none shadow-sm"
              value={filters.sort}
              onChange={(e) => setFilters({...filters, sort: e.target.value as any})}
            >
              <option value="rank">Sort by Rank</option>
              <option value="price">Sort by Price (High-Low)</option>
              <option value="revenue">Sort by Revenue (High-Low)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredCompanies.map(c => (
            <CompanyCard 
              key={c.id} 
              company={c} 
              onCompareToggle={toggleCompare} 
              isCompared={compareIds.includes(c.id)}
            />
          ))}
        </div>
        
        {filteredCompanies.length === 0 && (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 text-lg">No manufacturers found matching your criteria.</p>
          </div>
        )}
      </section>

      {/* Market Charts */}
      <MarketChart companies={COMPANIES} />

      {/* Reference section */}
      <section id="references" className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-12">
        <h3 className="text-xl font-bold text-deep-blue mb-6">Research & Verification References</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REFERENCES.map((ref, idx) => (
            <a 
              key={idx} 
              href={ref.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group p-4 rounded-xl border border-gray-100 hover:border-accent-green hover:bg-green-50 transition-all flex items-start space-x-3"
            >
              <div className="mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-hover:text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-deep-blue leading-tight">
                {ref.title}
              </span>
            </a>
          ))}
        </div>
        <p className="mt-6 text-xs text-gray-400 italic">
          Note: These links connect to official regulatory databases, leading medical journals, and established market intelligence firms to verify the data presented.
        </p>
      </section>

      {/* Comparison Modal */}
      {isComparing && (
        <ComparisonTool 
          selectedCompanies={COMPANIES.filter(c => compareIds.includes(c.id))} 
          onClose={() => setIsComparing(false)} 
        />
      )}

      {/* Quick Compare FAB */}
      {compareIds.length > 0 && !isComparing && (
        <button 
          onClick={() => setIsComparing(true)}
          className="fixed bottom-8 right-8 bg-accent-green text-white px-6 py-4 rounded-full shadow-2xl font-bold flex items-center space-x-2 z-40 hover:scale-105 transition-transform"
        >
          <span>Compare {compareIds.length}</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default HomePage;
