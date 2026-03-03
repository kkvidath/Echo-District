import React from 'react';
import { VIDEO_PLAYLISTS } from '../constants';
import { Play, MoreVertical, Shuffle, ListVideo } from 'lucide-react';

const VideoPage = () => {
  
  // Reusable Playlist Component
  const PlaylistColumn = ({ title, videos }: { title: string, videos: any[] }) => {
    // Duplicate videos to simulate a longer scrollable playlist for demonstration
    const displayVideos = [...videos, ...videos, ...videos, ...videos];

    return (
      <div className="flex flex-col bg-black h-[650px] border border-gray-800 group/playlist hover:border-gray-600 transition-colors duration-500">
          {/* Playlist Header */}
          <div className="p-6 md:p-8 border-b border-gray-800 bg-black relative z-10">
               <div className="flex items-start justify-between mb-6">
                 <div>
                    <h2 className="font-condensed font-bold text-3xl md:text-4xl uppercase tracking-tighter text-white mb-2 leading-none">{title}</h2>
                    <span className="text-attack-red text-[10px] uppercase tracking-[0.2em] font-bold block font-condensed">
                        {displayVideos.length} Videos • Playlist
                    </span>
                 </div>
                 <div className="w-10 h-10 border border-gray-800 flex items-center justify-center hover:bg-white hover:text-black hover:border-white transition-all duration-300 cursor-pointer text-gray-400">
                    <ListVideo className="w-5 h-5" />
                 </div>
               </div>

               <div className="flex items-center justify-between">
                   <button className="flex items-center gap-3 border border-white text-white px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-attack-red hover:border-attack-red hover:text-white transition-all duration-300 font-condensed">
                       <Play className="w-3 h-3 fill-current" /> Play All
                   </button>
                   <div className="flex gap-2">
                       <button className="p-3 border border-gray-800 hover:border-white hover:text-white text-gray-500 transition-colors" aria-label="Shuffle">
                          <Shuffle className="w-4 h-4" />
                       </button>
                       <button className="p-3 border border-gray-800 hover:border-white hover:text-white text-gray-500 transition-colors" aria-label="More">
                          <MoreVertical className="w-4 h-4" />
                       </button>
                   </div>
               </div>
          </div>

          {/* Scrollable List */}
          <div className="overflow-y-auto flex-1 custom-scrollbar bg-black p-0">
              {displayVideos.map((video, index) => (
                  <div key={`${video.id}-${index}`} className="group flex gap-4 p-4 hover:bg-[#111] cursor-pointer transition-colors items-start border-b border-gray-900 last:border-0">
                      {/* Index */}
                      <span className="text-gray-600 font-condensed font-bold text-sm w-4 mt-1 text-center shrink-0 group-hover:text-attack-red transition-colors">
                        {index + 1}
                      </span>

                      {/* Thumbnail */}
                      <div className="relative w-28 aspect-video bg-gray-900 overflow-hidden shrink-0">
                          <img 
                              src={video.image} 
                              alt={video.title} 
                              className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-300 grayscale group-hover:grayscale-0"
                          />
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                      </div>

                      {/* Info */}
                      <div className="flex flex-col min-w-0 pr-2 pt-0.5">
                          <h4 className="font-condensed font-bold text-lg text-gray-300 uppercase leading-[0.9] mb-2 line-clamp-2 group-hover:text-white transition-colors">
                              {video.title}
                          </h4>
                          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider truncate group-hover:text-attack-red transition-colors font-condensed">
                              {video.subtitle || video.label}
                          </p>
                      </div>
                  </div>
              ))}
          </div>
      </div>
    );
  };

  return (
    <div className="animate-in fade-in duration-500 bg-white text-black min-h-screen">
      
      {/* Page Header */}
      <div className="bg-white pt-20 pb-12 px-4 md:px-8 border-b border-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-attack-red font-bold uppercase tracking-widest text-xs font-condensed mb-2 block">
                Watch
              </span>
              <h1 className="font-condensed font-bold text-6xl md:text-8xl uppercase tracking-tighter leading-none">
                Video<br/>Archive
              </h1>
            </div>
            <p className="md:max-w-md text-gray-600 font-sans text-sm border-l-4 border-attack-red pl-6 py-1">
              Exclusive sets, live streams, and documentary series. Experience the underground from anywhere in the world.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <PlaylistColumn title="Echo Rooms" videos={VIDEO_PLAYLISTS.echoRooms} />
            <PlaylistColumn title="Live Streams" videos={VIDEO_PLAYLISTS.liveStreams} />
            <PlaylistColumn title="Series" videos={VIDEO_PLAYLISTS.series} />
        </div>
      </div>
    </div>
  );
};

export default VideoPage;