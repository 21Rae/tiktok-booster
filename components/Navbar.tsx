
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 tiktok-gradient rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-pink-200">
              <i className="fab fa-tiktok text-lg"></i>
            </div>
            <span className="text-2xl font-black tracking-tighter text-gray-900">
              AFFILIATE<span className="text-pink-500">PRO</span>
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="hidden sm:inline-block text-sm font-medium text-gray-500 mr-2">Ready to start?</span>
            <a 
              href="https://onboarding.sirz.co.uk" 
              className="bg-black text-white px-6 py-3 rounded-2xl font-bold hover:bg-gray-800 transition transform hover:scale-105 shadow-lg shadow-gray-200 flex items-center space-x-2"
            >
              <span>Apply Now</span>
              <i className="fas fa-sparkles text-yellow-400"></i>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
