
import React from 'react';
import { Link } from 'react-router-dom';
import { Company } from '../types';

interface Props {
  company: Company;
  onCompareToggle: (id: string) => void;
  isCompared: boolean;
}

const CompanyCard: React.FC<Props> = ({ company, onCompareToggle, isCompared }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
      <div className="relative h-48 bg-gray-50 flex items-center justify-center p-8">
        <img src={company.logo} alt={company.name} className="max-h-full max-w-full object-contain" />
        <div className="absolute top-4 left-4 bg-deep-blue text-white text-xs font-bold px-2 py-1 rounded">
          Rank #{company.rank}
        </div>
        <button 
          onClick={() => onCompareToggle(company.id)}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${isCompared ? 'bg-accent-green text-white' : 'bg-white text-gray-400 shadow-sm hover:bg-gray-100'}`}
        >
          {isCompared ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          )}
        </button>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 truncate">{company.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4 h-10">{company.description}</p>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Origin</div>
          <div className="text-xs text-gray-900 font-medium">{company.origin}</div>
          <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Revenue</div>
          <div className="text-xs text-green-600 font-bold">${company.revenue}M</div>
        </div>

        <Link 
          to={`/company/${company.id}`}
          className="block w-full text-center bg-gray-50 text-deep-blue py-3 rounded-lg font-semibold hover:bg-deep-blue hover:text-white transition-colors border border-gray-100"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CompanyCard;
