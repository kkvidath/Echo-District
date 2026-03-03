import React from 'react';
import { Play, Youtube, Clock, Share2 } from 'lucide-react';
import { VIDEOS } from '../constants';

interface VideoSectionProps {
  onNavigate: (page: string) => void;
}

const VideoSection: React.FC<VideoSectionProps> = ({ onNavigate }) => {
  const goToVideoArchive = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('video-archive');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="video-section" className="py-16 bg-black text-white border-y border-gray-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex items-center gap-6 mb-10 border-b border-white pb-4">
          <h2 className="font-condensed font-bold text-5xl uppercase tracking-tighter leading-none text-white">
            Video
          </h2>
          <div className="hidden md:flex gap-6 text-sm font-condensed font-bold uppercase tracking-widest text-gray-400">
            <a href="#" onClick={goToVideoArchive} className="hover:text-attack-red transition-colors">ECHO ROOMS</a>
            <a href="#" onClick={goToVideoArchive} className="hover:text-attack-red transition-colors">Live Streams</a>
            <a href="#" onClick={goToVideoArchive} className="hover:text-attack-red transition-colors">Series</a>
          </div>
        </div>

        {/* Top Section: Featured + Subscribe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Main Video */}
          <div className="lg:col-span-8" id={VIDEOS.featured.id}>
            <a 
              href={VIDEOS.featured.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group block relative aspect-video overflow-hidden bg-gray-900 mb-4"
            >
              {/* Image */}
              <img 
                src={VIDEOS.featured.image} 
                alt={VIDEOS.featured.title} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80" />

              {/* Labels & Icons Overlay */}
              <div className="absolute top-6 left-6 flex items-center gap-3">
                <span className="bg-black/80 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest font-condensed backdrop-blur-sm border border-white/10">
                  ECHO ROOMS London
                </span>
              </div>

              <div className="absolute top-6 right-6 flex gap-3 text-white/80">
                 <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-white">
                   <Clock className="w-5 h-5 drop-shadow-md" />
                   <span className="text-[10px] uppercase font-bold tracking-wider">Watch Later</span>
                 </div>
                 <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-white">
                   <Share2 className="w-5 h-5 drop-shadow-md" />
                   <span className="text-[10px] uppercase font-bold tracking-wider">Share</span>
                 </div>
              </div>

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-attack-red rounded-lg flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-10 h-10 text-white fill-current ml-1" />
                </div>
              </div>

              {/* Text Overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-condensed font-bold text-4xl md:text-6xl uppercase tracking-tighter leading-[0.85] mb-2 drop-shadow-lg text-white">
                  VeeQué Grooves<br/>and Ambience<br/><span className="text-gray-300">ECHO ROOMS London</span>
                </h3>
              </div>
            </a>
            
            <div>
              <h3 className="text-2xl font-bold font-condensed uppercase tracking-tight mb-1 text-white">
                {VIDEOS.featured.title}
              </h3>
              <p className="text-gray-400 font-sans text-base leading-snug">
                {VIDEOS.featured.subtitle}
              </p>
            </div>
          </div>

          {/* Subscribe Box */}
          <div className="lg:col-span-4">
            <div className="bg-gray-900 h-full p-8 flex flex-col justify-center relative overflow-hidden border border-gray-800">
              <div className="relative z-10">
                <h3 className="font-condensed font-bold text-4xl uppercase leading-none mb-6 text-white">
                  Join the <br/>
                  <span className="text-attack-red">Echo TV</span><br/>
                  family.
                </h3>
                <p className="text-gray-400 text-base leading-snug mb-8 max-w-xs font-sans">
                  Exclusive sets, documentaries, and interviews from the world's best DJs.
                </p>
                
                <button className="flex items-center bg-attack-red hover:bg-red-600 text-white px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors w-max">
                  <Youtube className="w-5 h-5 mr-2" />
                  Subscribe Now
                  <span className="ml-3 bg-white/10 px-2 py-0.5 text-[10px] rounded text-white font-bold">1M</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VIDEOS.latest.map((video) => (
            <div id={video.id} key={video.id} className="group cursor-pointer">
              <div className="relative aspect-video overflow-hidden bg-gray-900 mb-4 border border-gray-800">
                <img 
                  src={video.image} 
                  alt={video.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                
                <div className="absolute top-3 left-3">
                   <span className="bg-white/90 text-black px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest font-condensed">
                    {video.label}
                   </span>
                </div>
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center">
                    <Play className="w-5 h-5 text-white fill-current ml-0.5" />
                  </div>
                </div>
              </div>
              
              <h4 className="font-condensed font-bold text-xl uppercase leading-none mb-2 group-hover:text-attack-red transition-colors text-white">
                {video.title}
              </h4>
              <p className="text-gray-500 text-sm font-sans leading-snug line-clamp-2">
                {video.subtitle}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default VideoSection;