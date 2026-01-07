
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-white pt-12 pb-24 lg:pt-24 lg:pb-32">
      {/* Soft background blobs for friendliness */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-pink-50 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-50 rounded-full blur-3xl opacity-60"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-50 to-orange-50 text-pink-600 px-5 py-2.5 rounded-full font-bold text-sm mb-8 border border-pink-100 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-pink-500 animate-pulse"></span>
              <span>Friendly & Supportive Community 💖</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-8 text-gray-900">
              Your Shortcut to <br/>
              <span className="text-transparent bg-clip-text tiktok-gradient">TikTok Success</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed font-medium">
              We help you start your dream affiliate business. No stock, no complex ads—just you, your creativity, and our expert support. ✨
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5">
              <a 
                href="https://onboarding.sirz.co.uk" 
                className="bg-black text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-gray-800 transition-all shadow-2xl hover:shadow-pink-200/50 flex items-center justify-center space-x-3 group"
              >
                <span>Let's Get Started</span>
                <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
              </a>
              <div className="flex items-center justify-center sm:justify-start space-x-2 px-4">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-pink-100 border-2 border-white flex items-center justify-center text-[10px]">👩</div>
                  <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-[10px]">🧔</div>
                  <div className="w-8 h-8 rounded-full bg-green-100 border-2 border-white flex items-center justify-center text-[10px]">👩‍🦰</div>
                </div>
                <span className="text-sm font-bold text-gray-500">Join the waitlist</span>
              </div>
            </div>
            
            <div className="mt-16 grid grid-cols-2 gap-6 max-w-md">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-pink-50 rounded-xl flex items-center justify-center text-pink-500">
                  <i className="fas fa-heart"></i>
                </div>
                <span className="text-sm font-bold text-gray-700">Beginner Friendly</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-cyan-50 rounded-xl flex items-center justify-center text-cyan-500">
                  <i className="fas fa-clock"></i>
                </div>
                <span className="text-sm font-bold text-gray-700">Quick Setup</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 bg-white p-5 rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-gray-100 rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="rounded-[2.5rem] overflow-hidden aspect-[9/16] relative bg-black">
                {/* Replaced video with the requested 3D TikTok icon image */}
                <img 
                  src="https://images.unsplash.com/photo-1611605698323-b1e99cfd37ea?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="TikTok Pro" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-black flex items-center justify-center text-white text-xl shadow-lg border border-white/20">
                      <i className="fab fa-tiktok"></i>
                    </div>
                    <div>
                      <div className="text-lg font-black tracking-tight">Sarah's Lifestyle</div>
                      <div className="text-sm font-medium opacity-80 flex items-center space-x-2">
                        <span>34.2k followers</span>
                        <span className="w-1 h-1 bg-white rounded-full"></span>
                        <span className="text-pink-400">Beauty Niche</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex justify-between items-center group cursor-pointer hover:bg-white/20 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-pink-600 shadow-sm">
                        <i className="fas fa-shopping-bag"></i>
                      </div>
                      <div>
                        <div className="text-xs opacity-70 font-bold uppercase tracking-wider">Top Product</div>
                        <div className="text-sm font-black">Viral Glow Serum ✨</div>
                      </div>
                    </div>
                    <div className="bg-pink-500 px-4 py-2 rounded-xl text-xs font-black shadow-lg">VIEW</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Friendly floating elements */}
            <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce delay-700 hidden md:block">
              <span className="text-2xl">💰</span>
            </div>
            <div className="absolute bottom-12 -right-8 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce hidden md:block">
              <span className="text-2xl">🔥</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
