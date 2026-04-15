import React from 'react';

const AnimatedTitleSpinner = () => {
  return (
    // Background matches your dark premium theme
    <div className="relative flex items-center justify-center w-full h-screen bg-[#020813] overflow-hidden">
      
      {/* Title Container */}
      <div className="relative flex items-center justify-center h-full w-[75vw] opacity-70 hover:opacity-100 transition-opacity duration-500">
        
        {/* The Text */}
        <p className="text-white text-4xl md:text-6xl tracking-[0.2em] font-light uppercase z-10">
          Fort Energy
        </p>

        {/* The Spinner Container */}
        {/* Positioned absolutely to center it over/around the text, matching the 'top: 57%' from your CSS */}
        <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center pointer-events-none opacity-80">
          
          {/* The SVG Spinner */}
          {/* Using Tailwind's built-in 'animate-spin' which exactly matches '1s linear infinite' */}
          <svg 
            className="w-[120px] h-[120px] md:w-[200px] md:h-[200px] animate-spin" 
            viewBox="0 0 200 200" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Define the gradients for the stroke (The "Quiet Luxury" glow) */}
            <defs>
              <linearGradient id="spinner-firstHalf" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00c3ff" stopOpacity="1" />
                <stop offset="100%" stopColor="#00c3ff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="spinner-secondHalf" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#00c3ff" stopOpacity="0" />
                <stop offset="100%" stopColor="#00c3ff" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* The SVG Paths extracted from your snippet */}
            <g strokeWidth="2" strokeLinecap="round">
              {/* Bottom Half */}
              <path 
                stroke="url(#spinner-secondHalf)" 
                d="M 4 100 A 96 96 0 0 1 196 100" 
              />
              {/* Top Half */}
              <path 
                stroke="url(#spinner-firstHalf)" 
                d="M 196 100 A 96 96 0 0 1 4 100" 
              />
            </g>
          </svg>
          
        </div>
      </div>
    </div>
  );
};

export default AnimatedTitleSpinner;