
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { COMPANIES } from '../data';

const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const company = COMPANIES.find(c => c.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!company) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <h2 className="text-2xl font-bold">Manufacturer not found</h2>
        <Link to="/" className="text-deep-blue underline">Return to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-500 hover:text-deep-blue transition-colors font-medium"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Results
        </button>
        
        <a 
          href={company.websiteUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center px-6 py-3 bg-white border border-gray-200 rounded-xl text-deep-blue font-bold shadow-sm hover:bg-gray-50 transition-all hover:shadow-md"
        >
          <span>Visit Official Website</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Info & Stats */}
        <div className="lg:col-span-2 space-y-12">
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-12 items-center">
            <div className="w-48 h-48 bg-gray-50 rounded-2xl p-8 flex items-center justify-center flex-shrink-0 shadow-inner">
              <img src={company.logo} alt={company.name} className="max-w-full max-h-full object-contain" />
            </div>
            <div className="flex-grow">
              <div className="flex items-center space-x-3 mb-4">
                <span className="bg-deep-blue text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">Global Rank #{company.rank}</span>
                <span className="bg-accent-green text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">{company.origin}</span>
              </div>
              <h2 className="text-4xl font-bold text-deep-blue mb-4">{company.name}</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{company.description}</p>
              <div className="mt-6">
                 <p className="text-xs text-gray-400 font-medium uppercase tracking-tighter">Data Source: Official Corporate & Clinical Filings</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-deep-blue mb-6">Commercial Dynamics</h3>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-500">Business Model</span>
                  <span className="font-semibold text-gray-900">{company.businessModel}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-500">Est. Revenue</span>
                  <span className="font-bold text-green-600">${company.revenue}M USD</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-500">Device Price (Avg)</span>
                  <span className="font-semibold text-gray-900">${company.equipmentPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-500">Treatment Cost (Avg)</span>
                  <span className="font-semibold text-gray-900">${company.treatmentCost} / session</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-deep-blue mb-6">Market Presence</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-2">Primary Regions</h4>
                  <div className="flex flex-wrap gap-2">
                    {company.salesRegions.map(r => <span key={r} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">{r}</span>)}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-2">Target Audience</h4>
                  <div className="flex flex-wrap gap-2">
                    {company.targetAudience.map(a => <span key={a} className="px-3 py-1 bg-blue-50 text-deep-blue rounded-full text-xs font-medium">{a}</span>)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-deep-blue mb-8">Clinical Evidence & Studies</h3>
            <div className="space-y-6">
              {company.clinicalStudies.map((study, idx) => (
                <div key={idx} className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-gray-900">{study.studyName}</h4>
                    <span className="text-sm text-gray-400">{study.year}</span>
                  </div>
                  <p className="text-gray-600 italic">"Result: {study.result}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Product Line & Reviews */}
        <div className="space-y-12">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-deep-blue mb-8">Product Lineup</h3>
            <div className="space-y-8">
              {company.mainProducts.map((prod, idx) => (
                <div key={idx} className="border-l-4 border-accent-green pl-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{prod.name}</h4>
                  <ul className="space-y-1">
                    {prod.features.map((f, i) => (
                      <li key={i} className="text-sm text-gray-500 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-accent-green" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-deep-blue mb-8">Expert Feedback</h3>
            <div className="space-y-8">
              {company.customerReviews.map((review, idx) => (
                <div key={idx}>
                  <div className="flex text-yellow-400 mb-2">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{review.comment}"</p>
                  <div className="text-sm font-bold text-gray-900">{review.user}</div>
                  <div className="text-xs text-gray-400">{review.role}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1E3A8A] p-8 rounded-2xl text-white">
            <h3 className="font-bold mb-4">Certifications</h3>
            <div className="flex flex-wrap gap-2">
              {company.certifications.map(c => (
                <span key={c} className="bg-white/10 px-3 py-1 rounded text-xs font-bold border border-white/20">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
