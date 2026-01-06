
import React from 'react';

const Process: React.FC = () => {
  const steps = [
    { num: "01", title: "Apply Online", desc: "Start by applying through our portal to ensure your niche is a good fit." },
    { num: "02", title: "System Build", desc: "We build your affiliate and content foundation, setting up products and accounts." },
    { num: "03", title: "Start Posting", desc: "Use our custom app and content ideas to start posting with clarity." },
    { num: "04", title: "Monetise", desc: "Views turn into commissions as you scale your brand presence." },
    { num: "05", title: "Optimise", desc: "We track performance and replace underperformers to scale your income." }
  ];

  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4">How It Works</h2>
          <p className="text-gray-600">A clear path from zero to scaled affiliate revenue.</p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((s, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl text-center group">
                <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center text-xl font-black mx-auto mb-6 group-hover:bg-pink-600 transition-colors duration-300">
                  {s.num}
                </div>
                <h3 className="font-bold text-xl mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
