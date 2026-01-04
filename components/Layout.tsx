
import React from 'react';
import { Link } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB]">
      <header className="bg-[#1E3A8A] text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-[#10B981] rounded-lg flex items-center justify-center font-bold text-xl">M</div>
            <h1 className="text-xl font-bold tracking-tight hidden sm:block">Micro針 <span className="text-[#10B981]">PRO</span></h1>
          </Link>
          <nav className="flex space-x-6">
            <Link to="/" className="hover:text-[#10B981] transition-colors font-medium">Home</Link>
            <a href="#market-stats" className="hover:text-[#10B981] transition-colors font-medium">Market Analysis</a>
            <a href="#references" className="hover:text-[#10B981] transition-colors font-medium">References</a>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-[#111827] text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white text-lg font-bold mb-4">Electric Microneedle Hub</h3>
              <p className="text-sm leading-relaxed">
                Empowering aesthetics professionals with data-driven insights on the world's leading microneedling technologies.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-white">Directory</Link></li>
                <li><a href="#" className="hover:text-white">Methodology</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
            <div id="references">
              <h4 className="text-white font-bold mb-4">Contact & Inquiries</h4>
              <p className="text-sm">research@microneedle-hub.com</p>
              <p className="text-xs mt-4">© 2024 Global Aesthetics Research Group</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
