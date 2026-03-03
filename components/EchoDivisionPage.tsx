import React from 'react';
import { ArrowRight, Upload, Disc, Music } from 'lucide-react';

const EchoDivisionPage = () => {
  return (
    <div className="bg-[#050505] min-h-screen text-white pt-10 pb-20 animate-in fade-in duration-700 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
         
         {/* Hero / Coming Soon Content */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
            
            <div className="space-y-8 relative">
               {/* Background Glow */}
               <div className="absolute -top-20 -left-20 w-64 h-64 bg-attack-red/10 rounded-full blur-[100px] pointer-events-none"></div>

               <div className="inline-flex items-center gap-2 px-3 py-1 border border-attack-red/30 bg-attack-red/5 backdrop-blur-sm">
                  <div className="w-1.5 h-1.5 bg-attack-red rounded-full animate-pulse"></div>
                  <span className="text-attack-red text-[10px] font-bold uppercase tracking-[0.2em] font-condensed">Launching Q3 2026</span>
               </div>
               
               <h1 className="relative font-condensed font-bold text-7xl md:text-9xl uppercase leading-[0.85] tracking-tighter">
                  Echo<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-800">Division</span>
               </h1>

               <p className="text-lg text-gray-400 max-w-md font-sans leading-relaxed border-l-2 border-gray-800 pl-6">
                  The new sonic frontier. A record label dedicated to the darker, rawer side of electronic music. We are now accepting demos.
               </p>

               <div className="flex gap-8 pt-4">
                  <div className="flex flex-col">
                     <span className="text-[10px] uppercase tracking-widest text-gray-600 mb-1 font-bold">Formats</span>
                     <span className="font-condensed font-bold text-xl uppercase tracking-tight text-white">Vinyl / Digital</span>
                  </div>
                  <div className="w-px h-10 bg-gray-800"></div>
                  <div className="flex flex-col">
                     <span className="text-[10px] uppercase tracking-widest text-gray-600 mb-1 font-bold">Focus</span>
                     <span className="font-condensed font-bold text-xl uppercase tracking-tight text-white">Techno / IDM</span>
                  </div>
               </div>
            </div>

            {/* Demo Form */}
            <div className="bg-[#0a0a0a] border border-gray-900 p-8 md:p-10 relative group hover:border-gray-700 transition-colors duration-500 shadow-2xl">
                {/* Decorative Icon */}
                <div className="absolute top-6 right-6 opacity-[0.03] rotate-12 transition-transform duration-700 group-hover:rotate-45">
                   <Disc className="w-32 h-32" />
                </div>
                
                <h2 className="font-condensed font-bold text-3xl uppercase tracking-tight mb-6 flex items-center gap-2 text-white">
                   Submit Demo <Upload className="w-5 h-5 text-attack-red" />
                </h2>

                <form className="space-y-5 relative z-10">
                   <div className="grid grid-cols-2 gap-5">
                      <div className="space-y-2">
                         <label className="text-[9px] font-bold uppercase tracking-widest text-gray-500">Name</label>
                         <input type="text" className="w-full bg-[#111] border border-gray-800 p-3 text-white text-sm focus:border-attack-red focus:outline-none transition-colors placeholder-gray-700" placeholder="YOUR NAME" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[9px] font-bold uppercase tracking-widest text-gray-500">Artist Name</label>
                         <input type="text" className="w-full bg-[#111] border border-gray-800 p-3 text-white text-sm focus:border-attack-red focus:outline-none transition-colors placeholder-gray-700" placeholder="ALIAS" />
                      </div>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-widest text-gray-500">Email</label>
                      <input type="email" className="w-full bg-[#111] border border-gray-800 p-3 text-white text-sm focus:border-attack-red focus:outline-none transition-colors placeholder-gray-700" placeholder="CONTACT@EMAIL.COM" />
                   </div>

                   <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-widest text-gray-500">Demo URL (SoundCloud/Dropbox)</label>
                      <input type="url" className="w-full bg-[#111] border border-gray-800 p-3 text-white text-sm focus:border-attack-red focus:outline-none transition-colors placeholder-gray-700" placeholder="HTTPS://" />
                   </div>

                   <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-widest text-gray-500">Message</label>
                      <textarea rows={3} className="w-full bg-[#111] border border-gray-800 p-3 text-white text-sm focus:border-attack-red focus:outline-none transition-colors resize-none placeholder-gray-700" placeholder="TELL US ABOUT THE TRACK..."></textarea>
                   </div>

                   <button type="submit" className="w-full bg-white text-black font-condensed font-bold uppercase tracking-widest py-4 text-sm hover:bg-attack-red hover:text-white transition-all duration-300 mt-2 flex justify-center items-center gap-2 group/btn">
                      Send Demo <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                   </button>
                </form>
            </div>

         </div>

         {/* Footer area for Division */}
         <div className="border-t border-gray-900 mt-20 pt-8 flex justify-between items-center text-gray-600 text-[10px] uppercase tracking-widest">
            <span>&copy; 2026 Echo Division. All rights reserved.</span>
            <div className="flex gap-4">
               <span className="hover:text-white cursor-pointer transition-colors">Instagram</span>
               <span className="hover:text-white cursor-pointer transition-colors">SoundCloud</span>
               <span className="hover:text-white cursor-pointer transition-colors">Bandcamp</span>
            </div>
         </div>
      </div>
    </div>
  );
};

export default EchoDivisionPage;