
import React from 'react';
import { ServiceCategory } from '../types';

const Features: React.FC = () => {
  const features = [
    {
      title: "Account & Monetisation",
      category: ServiceCategory.SETUP,
      icon: "fa-user-gear",
      items: [
        "Personal account optimisation",
        "Bio + niche positioning",
        "TikTok Shop affiliate onboarding",
        "Compliance-safe setup"
      ]
    },
    {
      title: "Product Research",
      category: ServiceCategory.RESEARCH,
      icon: "fa-magnifying-glass-chart",
      items: [
        "Curated 4.5★+ rated list",
        "Reliable UK shipping options",
        "20% affiliate commissions",
        "High conversion potential"
      ]
    },
    {
      title: "Content System",
      category: ServiceCategory.CONTENT,
      icon: "fa-clapperboard",
      items: [
        "AI Influencer content generation",
        "Customized App for your niche",
        "Proven video formats",
        "Hook formulas & timing strategy"
      ]
    },
    {
      title: "Scale & Growth",
      category: ServiceCategory.ADDITIONAL,
      icon: "fa-rocket",
      items: [
        "Monthly product refresh",
        "Performance data reviews",
        "Affiliate compliant checks",
        "Paid ad scale support"
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h2 className="text-4xl font-black mb-4">What's Included in the System</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">We handle the technical setup and strategic heavy lifting so you can focus on building your brand.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-pink-600 text-2xl mb-6 group-hover:bg-pink-600 group-hover:text-white transition-colors">
              <i className={`fas ${f.icon}`}></i>
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">{f.category}</div>
            <h3 className="text-xl font-bold mb-4">{f.title}</h3>
            <ul className="space-y-3 text-left">
              {f.items.map((item, i) => (
                <li key={i} className="flex items-start space-x-3 text-sm text-gray-600">
                  <i className="fas fa-check-circle text-emerald-500 mt-1"></i>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
