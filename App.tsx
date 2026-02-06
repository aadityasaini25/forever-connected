
import React, { useState, useCallback, useRef } from 'react';
import { AppStage, Position } from './types';
import FloatingHearts from './components/FloatingHearts';
import HugAnimation from './components/HugAnimation';

const PARTNER_NAME = "Khushii";

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.INTRO);
  const [noButtonPos, setNoButtonPos] = useState<Position>({ x: 0, y: 0 });
  const [isKissing, setIsKissing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleNoHover = useCallback(() => {
    if (!containerRef.current) return;
    
    const container = containerRef.current.getBoundingClientRect();
    
    // Calculate a new random position within the container bounds
    const newX = Math.random() * (container.width - 200) - (container.width / 2) + 100;
    const newY = Math.random() * (container.height - 200) - (container.height / 2) + 100;
    
    setNoButtonPos({ x: newX, y: newY });
  }, []);

  const handleYesClick = () => {
    setIsKissing(true);
    // Sequence the transition
    setTimeout(() => {
      setStage(AppStage.SUCCESS);
    }, 2500);
  };

  const renderIntro = () => (
    <div className="flex flex-col items-center justify-center text-center px-6 max-w-lg space-y-8 animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-romantic text-rose-500 font-bold leading-tight">
        Miles apart, but always connected by heart ❤️
      </h1>
      <p className="text-lg text-rose-400 font-medium leading-relaxed">
        Distance is just a test of how far love can travel. Every mile between us is just another reason why our love is so special.
      </p>
      <button
        onClick={() => setStage(AppStage.QUESTION)}
        className="px-10 py-4 bg-rose-400 text-white rounded-full text-xl shadow-lg hover:bg-rose-500 transition-all transform hover:scale-110 animate-pulse-gentle"
      >
        Continue 💌
      </button>
    </div>
  );

  const renderQuestion = () => (
    <div 
      ref={containerRef}
      className="relative flex flex-col items-center justify-center text-center px-6 min-h-[400px] w-full max-w-4xl space-y-12 animate-fade-in"
    >
      {isKissing ? (
        <div className="flex flex-col items-center animate-bounce-in">
          <div className="text-8xl mb-4">😘</div>
          <h2 className="text-3xl font-romantic text-rose-600">Yay! ❤️</h2>
        </div>
      ) : (
        <>
          <h2 className="text-4xl md:text-6xl font-romantic text-rose-600 font-bold">
            {PARTNER_NAME}, will you be my Valentine? 💕
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 w-full mt-10">
            <button
              onClick={handleYesClick}
              className="z-10 px-12 py-4 bg-rose-500 text-white rounded-full text-2xl font-bold shadow-xl hover:bg-rose-600 transition-all transform hover:scale-110 active:scale-95"
            >
              YES ❤️
            </button>
            <button
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              style={{
                transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
              className="px-12 py-4 bg-gray-100 text-gray-400 rounded-full text-2xl font-bold shadow-sm cursor-default select-none opacity-80"
            >
              NO 🙈
            </button>
          </div>
        </>
      )}
    </div>
  );

  const renderSuccess = () => (
    <div className="flex flex-col items-center justify-center text-center px-6 py-10 space-y-6 animate-fade-in overflow-y-auto max-h-screen">
      <HugAnimation />
      
      {/* Photo Frame Section */}
      <div className="relative p-3 bg-white shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500 border-8 border-white w-64 md:w-80 shrink-0">
        <div className="bg-rose-50 aspect-[4/5] flex items-center justify-center overflow-hidden">
          {/* REPLACE THE SRC BELOW WITH YOUR ACTUAL IMAGE URL */}
          <img 
            src="/us.jpg" 
            alt="US" 
            className="w-full h-full object-cover"
          />
        </div>
        <p className="mt-4 font-romantic text-2xl text-rose-500 font-bold">Us Forever ❤️</p>
      </div>

      <div className="space-y-4 max-w-md">
        <h2 className="text-3xl md:text-5xl font-romantic text-rose-600 font-bold">
          Distance can't stop us.
        </h2>
        
        {/* Romantic Thoughts Section */}
        <div className="flex flex-col space-y-2 py-4">
           <p className="text-rose-500 italic font-medium">"In your smile, I see something more beautiful than stars."</p>
           <p className="text-rose-400 italic font-medium">"You're my favorite person in every universe."</p>
           <p className="text-rose-500 italic font-medium">"I can't wait to hold you again and never let go."</p>
        </div>

        <p className="text-xl text-rose-400 font-semibold italic">
          Thank you for being my Valentine {PARTNER_NAME} ❤️
        </p>
        <p className="text-lg text-rose-300 font-medium">
          "This hug will turn real soon."
        </p>
      </div>

      <div className="pt-4 text-rose-200 text-sm">
        ✨ Forever Yours ✨
      </div>
    </div>
  );

  return (
    <main className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#fff5f7]">
      <FloatingHearts />
      
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 p-8 opacity-20 hidden md:block">🌸</div>
      <div className="absolute bottom-0 right-0 p-8 opacity-20 hidden md:block">🌸</div>
      
      <section className="z-10 w-full flex justify-center">
        {stage === AppStage.INTRO && renderIntro()}
        {stage === AppStage.QUESTION && renderQuestion()}
        {stage === AppStage.SUCCESS && renderSuccess()}
      </section>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGentle {
          0%, 100% { transform: scale(1); box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
          50% { transform: scale(1.05); box-shadow: 0 20px 25px -5px rgba(244, 63, 94, 0.2); }
        }
        @keyframes bounceIn {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.1); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 1.2s ease-out forwards;
        }
        .animate-pulse-gentle {
          animation: pulseGentle 3s ease-in-out infinite;
        }
        .animate-bounce-in {
          animation: bounceIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </main>
  );
};

export default App;
