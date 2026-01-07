
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import InteractiveHookGen from './components/InteractiveHookGen';
import Process from './components/Process';
import VideoShowcase from './components/VideoShowcase';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-pink-100 selection:text-pink-900">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        {/* Value Prop Banner - More Friendly & Soft */}
        <section className="bg-gray-900 py-12 overflow-hidden relative">
          <div className="flex animate-marquee whitespace-nowrap space-x-12 items-center">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="flex items-center space-x-6 text-white/90 text-lg font-bold tracking-tight">
                <span className="flex items-center space-x-2">
                  <i className="fas fa-check-circle text-emerald-400"></i>
                  <span>No Stock Needed</span>
                </span>
                <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                <span className="flex items-center space-x-2">
                  <i className="fas fa-check-circle text-emerald-400"></i>
                  <span>No Ads Required</span>
                </span>
                <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                <span className="flex items-center space-x-2">
                  <i className="fas fa-check-circle text-emerald-400"></i>
                  <span>UK Compliance Safe</span>
                </span>
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span className="flex items-center space-x-2">
                  <i className="fas fa-check-circle text-emerald-400"></i>
                  <span>Done-For-You System</span>
                </span>
              </div>
            ))}
          </div>
          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              display: flex;
              width: 200%;
              animation: marquee 40s linear infinite;
            }
          `}} />
        </section>

        <Features />
        
        <VideoShowcase />

        {/* Comparison Section - Friendly Modern Cards */}
        <section className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Why Choose This System?</h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">Most creators struggle alone. We provide the tools, the tech, and the community to help you win. 🚀</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-10">
              <div className="bg-gray-50 p-10 rounded-[3rem] border border-gray-100 opacity-80 scale-95 origin-right">
                <h3 className="text-2xl font-black mb-8 text-gray-500 flex items-center space-x-3">
                  <i className="fas fa-frown-open text-3xl"></i>
                  <span>The "Stressful" Way</span>
                </h3>
                <ul className="space-y-6">
                  {[
                    "Guessing what products might sell",
                    "Recording videos with no plan",
                    "Technical setup headaches",
                    "Posting once a month",
                    "Hoping for the best"
                  ].map((t, i) => (
                    <li key={i} className="flex items-center space-x-4 text-gray-400 font-medium">
                      <div className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center">
                        <i className="fas fa-times text-[10px]"></i>
                      </div>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white p-10 rounded-[3rem] border-2 border-pink-100 shadow-[0_40px_80px_-20px_rgba(236,72,153,0.15)] relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-pink-500 text-white px-6 py-2 rounded-bl-3xl font-black text-xs uppercase tracking-widest">Recommended</div>
                <h3 className="text-2xl font-black mb-8 text-gray-900 flex items-center space-x-3">
                  <i className="fas fa-rocket text-pink-500 text-3xl"></i>
                  <span>The Pro Affiliate Way</span>
                </h3>
                <ul className="space-y-6">
                  {[
                    "Hand-picked 4.5★+ viral products",
                    "Custom App with fresh content ideas",
                    "Pro AI-generated influencer clips",
                    "Step-by-step strategy for scaling",
                    "30 days of expert marketing support"
                  ].map((t, i) => (
                    <li key={i} className="flex items-center space-x-4 text-gray-800 font-bold">
                      <div className="w-8 h-8 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
                        <i className="fas fa-check text-sm"></i>
                      </div>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <InteractiveHookGen />
        
        <Process />

        {/* Friendly Final CTA */}
        <section className="py-32 bg-pink-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="mb-10 flex justify-center space-x-2">
                {[1,2,3,4,5].map(i => <i key={i} className="fas fa-star text-yellow-400"></i>)}
              </div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter text-gray-900">Ready to start your journey? 💝</h2>
              <p className="text-xl text-gray-600 mb-12 leading-relaxed font-medium">
                We're here to make your TikTok affiliate experience smooth, fun, and profitable. 
                Don't do it alone—join the community of successful creators today.
              </p>
              <div className="flex flex-col items-center">
                <a 
                  href="https://onboarding.sirz.co.uk" 
                  className="bg-black text-white px-12 py-6 rounded-[2.5rem] font-black text-2xl hover:bg-gray-800 transition shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] hover:scale-105"
                >
                  Yes, Sign Me Up!
                </a>
                <p className="mt-8 text-gray-400 text-sm font-bold flex items-center space-x-2">
                  <i className="fas fa-lock text-emerald-500"></i>
                  <span>Safe, Secure & Compliance-Verified</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
