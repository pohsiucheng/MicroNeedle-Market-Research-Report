
import React from 'react';
import { Company } from '../types';

interface Props {
  selectedCompanies: Company[];
  onClose: () => void;
}

const ComparisonTool: React.FC<Props> = ({ selectedCompanies, onClose }) => {
  if (selectedCompanies.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="p-6 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-2xl font-bold text-deep-blue">Market Comparison Matrix</h2>
          <div className="flex space-x-4">
            <button 
              onClick={() => window.print()} 
              className="bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Export PDF
            </button>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-grow overflow-auto p-6">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-4 border font-bold text-gray-700">Metrics</th>
                {selectedCompanies.map(c => (
                  <th key={c.id} className="p-4 border font-bold text-center text-deep-blue min-w-[200px]">
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border font-semibold bg-gray-50">Origin</td>
                {selectedCompanies.map(c => <td key={c.id} className="p-4 border text-center">{c.origin}</td>)}
              </tr>
              <tr>
                <td className="p-4 border font-semibold bg-gray-50">Est. Revenue</td>
                {selectedCompanies.map(c => <td key={c.id} className="p-4 border text-center text-green-600 font-bold">${c.revenue}M</td>)}
              </tr>
              <tr>
                <td className="p-4 border font-semibold bg-gray-50">Equipment Price</td>
                {selectedCompanies.map(c => <td key={c.id} className="p-4 border text-center font-medium">${c.equipmentPrice.toLocaleString()}</td>)}
              </tr>
              <tr>
                <td className="p-4 border font-semibold bg-gray-50">Treatment Price</td>
                {selectedCompanies.map(c => <td key={c.id} className="p-4 border text-center font-medium">${c.treatmentCost}</td>)}
              </tr>
              <tr>
                <td className="p-4 border font-semibold bg-gray-50">Business Model</td>
                {selectedCompanies.map(c => <td key={c.id} className="p-4 border text-center text-sm">{c.businessModel}</td>)}
              </tr>
              <tr>
                <td className="p-4 border font-semibold bg-gray-50">Market Share</td>
                {selectedCompanies.map(c => <td key={c.id} className="p-4 border text-center">{c.marketShare}%</td>)}
              </tr>
              <tr>
                <td className="p-4 border font-semibold bg-gray-50">Main Certifications</td>
                {selectedCompanies.map(c => (
                  <td key={c.id} className="p-4 border text-center">
                    <div className="flex flex-wrap justify-center gap-1">
                      {c.certifications.map(cert => (
                        <span key={cert} className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded uppercase font-bold">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ComparisonTool;
