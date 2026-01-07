
import React, { useRef, useState } from 'react';

interface VideoCardProps {
  sample: {
    title: string;
    tag: string;
    videoUrl: string;
    poster: string;
    features: string[];
    likes: string;
  };
}

const VideoCard: React.FC<VideoCardProps> = ({ sample }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      setIsPlaying(true);
      videoRef.current.play().catch(err => console.log("Playback interrupted", err));
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      setIsPlaying(false);
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div 
      className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-2xl hover:shadow-pink-200/40 transition-all duration-700 hover:-translate-y-4 cursor-pointer border border-gray-100"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="aspect-[9/16] relative overflow-hidden bg-black">
        <video 
          ref={videoRef}
          src={sample.videoUrl} 
          poster={sample.poster}
          className={`w-full h-full object-cover transition-all duration-700 ${isPlaying ? 'scale-105' : 'scale-100 opacity-90'}`}
          loop
          muted
          playsInline
        />
        
        {/* Mock TikTok Interface Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Side Icons */}
          <div className="absolute right-3 bottom-24 flex flex-col items-center space-y-5">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white text-lg border border-white/20">
                <i className="fas fa-heart"></i>
              </div>
              <span className="text-[10px] font-bold text-white mt-1 shadow-sm">{sample.likes}</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white text-lg border border-white/20">
                <i className="fas fa-comment-dots"></i>
              </div>
              <span className="text-[10px] font-bold text-white mt-1">842</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white text-lg border border-white/20">
                <i className="fas fa-bookmark"></i>
              </div>
              <span className="text-[10px] font-bold text-white mt-1">2.1k</span>
            </div>
            <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white text-lg border border-white/20">
              <i className="fas fa-share"></i>
            </div>
            {/* Spinning Music Disc Animation */}
            <div className={`w-8 h-8 rounded-full border-4 border-gray-800 bg-gray-900 flex items-center justify-center overflow-hidden ${isPlaying ? 'animate-spin' : ''}`}>
              <div className="w-4 h-4 rounded-full tiktok-gradient"></div>
            </div>
          </div>

          {/* Bottom Info Gradient */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 pt-20">
            <div className="mb-3">
              <span className="px-3 py-1 bg-pink-500 text-white rounded-full text-[10px] font-black uppercase tracking-widest border border-pink-400 shadow-lg">
                {sample.tag}
              </span>
            </div>
            <h3 className="text-xl font-black text-white mb-2 tracking-tight">@{sample.title}</h3>
            <p className="text-xs text-white/80 font-medium mb-4 line-clamp-2">The only {sample.tag.toLowerCase()} product you actually need this season! #viral #musthave ✨</p>
            
            <div className="flex flex-wrap gap-2">
              {sample.features.map((f, i) => (
                <span key={i} className="text-[10px] font-bold text-cyan-300 flex items-center bg-cyan-900/40 px-2 py-0.5 rounded-lg border border-cyan-500/30">
                  <i className="fas fa-sparkles mr-1 text-[8px]"></i> {f}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Big Central Play Icon - Disappears on Play */}
        {!isPlaying && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/40 shadow-2xl transition-all duration-300 group-hover:scale-110">
            <i className="fas fa-play text-white text-2xl ml-1"></i>
          </div>
        )}
        
        {/* AI "Processing" Animation - Only visible when playing */}
        {isPlaying && (
          <div className="absolute top-6 left-6 animate-pulse">
            <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
              <div className="w-2 h-2 bg-pink-500 rounded-full animate-ping"></div>
              <span className="text-[10px] font-black text-white uppercase tracking-tighter">AI LIVE STREAM</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const VideoShowcase: React.FC = () => {
  const samples = [
    {
      title: "GlowBeauty",
      tag: "Beauty",
      // Real vertical video URL (sample UGC style)
      videoUrl: "https://v1.bg.ot0.me/202305/04/1683213072_7505.mp4",
      poster: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=400&h=711",
      features: ["Voice Clone", "4K UGC"],
      likes: "42.5k"
    },
    {
      title: "DailyEssential",
      tag: "Lifestyle",
      videoUrl: "https://v1.bg.ot0.me/202305/04/1683213098_1923.mp4",
      poster: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400&h=711",
      features: ["Auto-Editing", "Trends"],
      likes: "128k"
    },
    {
      title: "TechUnbox",
      tag: "Gadgets",
      videoUrl: "https://v1.bg.ot0.me/202305/04/1683213123_4523.mp4",
      poster: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400&h=711",
      features: ["Hooks v2.1", "Captions"],
      likes: "12.1k"
    },
    {
      title: "MindfulSpace",
      tag: "Wellness",
      videoUrl: "https://v1.bg.ot0.me/202305/04/1683213145_8932.mp4",
      poster: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400&h=711",
      features: ["Soft Glow", "Zen Audio"],
      likes: "3.4k"
    }
  ];

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-5 py-2 bg-gradient-to-r from-pink-500 to-cyan-500 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-lg">
            AI GENERATED CONTENT ✨
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter text-gray-900 leading-tight">
            Stop Guessing. <br/>
            <span className="text-transparent bg-clip-text tiktok-gradient">Start Converting.</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-xl font-medium leading-relaxed">
            Every video is engineered by our AI to trigger the TikTok algorithm. 
            Hover to witness the viral potential of our "Done-For-You" clips.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {samples.map((sample, idx) => (
            <VideoCard key={idx} sample={sample} />
          ))}
        </div>
        
        <div className="mt-24 flex flex-col items-center">
          <div className="bg-white px-10 py-6 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-12">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center text-pink-500">
                <i className="fas fa-bolt"></i>
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Speed</div>
                <div className="text-sm font-black">24h Delivery</div>
              </div>
            </div>
            <div className="hidden md:block h-10 w-px bg-gray-100"></div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center text-cyan-500">
                <i className="fas fa-chart-line"></i>
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Performance</div>
                <div className="text-sm font-black">Algorithm Optimized</div>
              </div>
            </div>
            <div className="hidden md:block h-10 w-px bg-gray-100"></div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-500">
                <i className="fas fa-robot"></i>
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Tech</div>
                <div className="text-sm font-black">Next-Gen AI UGC</div>
              </div>
            </div>
          </div>
          <p className="mt-12 text-gray-400 font-bold italic text-sm text-center max-w-lg">
            "We don't just make videos; we make high-retention assets that turn scrolling viewers into paying customers."
          </p>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
