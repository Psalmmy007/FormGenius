import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 40 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Shape: Black Container */}
      <rect x="4" y="4" width="32" height="32" rx="10" fill="#09090b" />
      
      {/* Internal Elements: Yellow Lines */}
      <path d="M12 14H22" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" strokeOpacity="1" />
      <path d="M12 21H18" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.7" />
      
      {/* The AI Sparkle/Star Element: Bright Yellow */}
      <path 
        d="M28 20L29.5 24.5L34 26L29.5 27.5L28 32L26.5 27.5L22 26L26.5 24.5L28 20Z" 
        fill="#FACC15" 
      />
    </svg>
  );
};
