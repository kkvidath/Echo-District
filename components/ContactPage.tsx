import React from 'react';

const ContactPage = () => {
  return (
    <section className="py-20 bg-white min-h-[60vh] flex flex-col items-center justify-center animate-in fade-in duration-500">
      <div className="w-full max-w-2xl px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-condensed font-bold text-5xl md:text-7xl uppercase tracking-tighter leading-none mb-4">
            Contact<span className="text-attack-red">.</span>
          </h1>
          <p className="text-gray-500 font-sans text-sm md:text-base max-w-md mx-auto">
            Got a tip? Want to advertise? Or just want to say hello?
          </p>
        </div>

        {/* Form */}
        <form className="space-y-8 font-mono text-sm">
          
          {/* Name */}
          <div className="space-y-2">
            <label className="block font-bold uppercase tracking-wider text-xs">Name *</label>
            <input 
              type="text" 
              className="w-full border border-black p-3 focus:outline-none focus:ring-1 focus:ring-black bg-white rounded-none"
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="block font-bold uppercase tracking-wider text-xs">Email *</label>
            <input 
              type="email" 
              className="w-full border border-black p-3 focus:outline-none focus:ring-1 focus:ring-black bg-white rounded-none"
              required
            />
          </div>

          {/* Dropdown */}
          <div className="space-y-2">
            <label className="block font-bold uppercase tracking-wider text-xs">I have a question about: *</label>
            <div className="relative">
              <select className="w-full border border-black p-3 appearance-none bg-white focus:outline-none focus:ring-1 focus:ring-black rounded-none cursor-pointer">
                <option>Advertising / Working with Attack</option>
                <option>Editorial / News Tip</option>
                <option>Shop / Order Support</option>
                <option>General Inquiry</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-black">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <label className="block font-bold uppercase tracking-wider text-xs">Message *</label>
            <textarea 
              rows={6}
              className="w-full border border-black p-3 focus:outline-none focus:ring-1 focus:ring-black bg-white rounded-none resize-y"
              required
            ></textarea>
          </div>

          {/* Mock hCaptcha */}
          <div className="border border-[#d3d3d3] bg-[#f9f9f9] p-3 w-fit rounded flex items-center gap-4 pr-12 shadow-sm">
            <div className="flex items-center gap-3">
              <input type="checkbox" className="w-6 h-6 border-2 border-gray-300 rounded-sm cursor-pointer accent-gray-500" />
              <span className="text-sm text-black font-sans">I am human</span>
            </div>
            <div className="flex flex-col items-end ml-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Image_created_with_a_mobile_phone.png/640px-Image_created_with_a_mobile_phone.png" alt="captcha" className="w-6 h-6 object-contain opacity-50" />
              <span className="text-[8px] text-gray-400 mt-1">hCaptcha</span>
              <div className="flex gap-1 text-[8px] text-gray-400">
                <span>Privacy</span>
                <span>-</span>
                <span>Terms</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button 
              type="submit"
              className="border-2 border-black bg-white text-black font-condensed font-bold text-sm uppercase tracking-widest px-10 py-3 hover:bg-black hover:text-white transition-colors duration-300"
            >
              Submit
            </button>
          </div>

        </form>
      </div>
    </section>
  );
};

export default ContactPage;