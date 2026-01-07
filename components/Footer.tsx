
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 tiktok-gradient rounded-lg flex items-center justify-center text-white font-bold">T</div>
              <span className="text-2xl font-black tracking-tight">AFFILIATE PRO</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              We help creators build legal, sustainable, and high-income affiliate systems on TikTok. No inventory, no ads, just strategic content.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition" aria-label="X (formerly Twitter)"><i className="fab fa-x-twitter"></i></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Success Stories</a></li>
              <li><a href="#" className="hover:text-white transition">Affiliate Guide</a></li>
              <li><a href="#" className="hover:text-white transition">Niche Mastery</a></li>
              <li><a href="#" className="hover:text-white transition">Compliance Info</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="https://onboarding.sirz.co.uk" className="hover:text-white transition">Apply Now</a></li>
              <li><a href="#" className="hover:text-white transition">Legal Notice</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© 2024 Affiliate Pro System. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Built for creators by creators.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
