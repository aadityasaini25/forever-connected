
import React from 'react';

const HugAnimation: React.FC = () => {
  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <div className="animate-hug-left absolute left-0 text-6xl">🧸</div>
      <div className="animate-hug-right absolute right-0 text-6xl">💖</div>
      <style>{`
        @keyframes hug-left {
          0%, 100% { transform: translateX(0) scale(1); }
          50% { transform: translateX(40px) scale(1.1); }
        }
        @keyframes hug-right {
          0%, 100% { transform: translateX(0) scale(1); }
          50% { transform: translateX(-40px) scale(1.1); }
        }
        .animate-hug-left {
          animation: hug-left 2s ease-in-out infinite;
        }
        .animate-hug-right {
          animation: hug-right 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default HugAnimation;
