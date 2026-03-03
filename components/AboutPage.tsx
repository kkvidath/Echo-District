import React from 'react';

const AboutPage = () => {
  return (
    <section className="py-16 md:py-24 bg-white min-h-screen animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 border-b border-black pb-12">
          <div className="lg:col-span-8">
            <span className="text-attack-red font-bold uppercase tracking-widest text-xs font-condensed mb-4 block">
              Established 2024
            </span>
            <h1 className="font-condensed font-bold text-6xl md:text-8xl uppercase tracking-tighter leading-[0.85] mb-6">
              Echo<span className="text-attack-red">.</span><br/>District
            </h1>
          </div>
          <div className="lg:col-span-4 flex items-end">
             <p className="font-condensed font-bold text-xl uppercase leading-none tracking-tight text-gray-400 border-l-4 border-attack-red pl-6">
               Documenting the underground sound, scene, and technology driving the future.
             </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Main Text */}
          <div className="lg:col-span-7">
            <div className="prose prose-lg font-sans text-gray-800 space-y-8 leading-relaxed">
              <p className="first-letter:text-5xl first-letter:font-bold first-letter:font-condensed first-letter:float-left first-letter:mr-3 first-letter:mt-[-6px]">
                Echo District is a Toronto-based independent cultural media organization dedicated to documenting, amplifying, and supporting underground music, dance events, and contemporary club culture. Operating at the intersection of media production, community engagement, and live programming, the organization focuses on elevating emerging and underrepresented artists while creating pathways for their artistic growth and visibility.
              </p>
              
              <p>
                Through original editorial work, high-quality video and audio documentation, curated live events, and educational initiatives, Echo District builds platforms that showcase both local and international talent while preserving the cultural narratives of electronic music communities. The organization prioritizes artistic integrity, accessibility, and community-driven storytelling over commercial trends, bringing overlooked and hidden talent to the attention of wider audiences.
              </p>
              
              <p>
                Echo District functions as both a media platform and a cultural facilitator, producing compelling digital content alongside public programming that fosters meaningful connections between artists, audiences, and creative communities. By combining cultural documentation with live experiences, Echo District strengthens cultural infrastructure, provides sustainable exposure for artists, and contributes to the long-term vitality of independent music ecosystems.
              </p>
            </div>
            
            <div className="mt-16 pt-10 border-t border-gray-100">
                <img 
                    src="https://images.unsplash.com/photo-1555449767-e9253401c056?q=80&w=1600&auto=format&fit=crop" 
                    alt="Echo District Studio" 
                    className="w-full h-64 md:h-96 object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-700"
                />
                <p className="text-xs font-mono uppercase text-gray-400 mt-2">Echo District HQ / Toronto</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 lg:col-start-9 space-y-12">
            
            <div className="bg-attack-cream p-8">
              <h3 className="font-condensed font-bold text-2xl uppercase mb-6">Our Mission</h3>
              <ul className="space-y-4 font-sans text-sm font-medium">
                <li className="flex gap-3">
                  <span className="text-attack-red font-bold">01</span>
                  <span>Amplify underground voices.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-attack-red font-bold">02</span>
                  <span>Document cultural history.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-attack-red font-bold">03</span>
                  <span>Foster creative community.</span>
                </li>
              </ul>
            </div>

            <div className="border border-black p-8 text-center">
              <h3 className="font-condensed font-bold text-2xl uppercase mb-4">Join The Team</h3>
              <p className="text-gray-600 text-sm mb-6">
                We are always looking for writers, photographers, and videographers.
              </p>
              <button className="text-xs font-bold uppercase tracking-widest border-b-2 border-attack-red pb-1 hover:text-attack-red transition-colors">
                View Openings
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutPage;