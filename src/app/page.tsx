"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [showSetlist, setShowSetlist] = useState(false);

  const setlist = [
    { title: "Opening Act", duration: "3:45" },
    { title: "Midnight Blues", duration: "4:12" },
    { title: "Electric Dreams", duration: "5:23" },
    { title: "Neon Nights", duration: "3:58" },
    { title: "City Lights", duration: "4:35" },
    { title: "Encore: Final Bow", duration: "6:15" },
  ];

  return (
    <div className="relative min-h-[100dvh] overflow-hidden">
      {/* Hero Section */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          showSetlist ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="relative h-[100dvh] w-full bg-black">
          {/* Background Image */}
          <Image
            src="/start.jpg"
            alt="Band Hero"
            fill
            className="object-contain object-center"
            priority
            quality={90}
            sizes="100vw"
          />
          
          {/* Overlay for better button visibility */}
          <div className="absolute inset-0 bg-black/10" />
          
          {/* Start Button */}
          <button
            onClick={() => setShowSetlist(true)}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 group transition-transform duration-300 hover:scale-110 active:scale-95 w-[250px] max-w-[180px] sm:max-w-[250px]"
            aria-label="View Setlist"
          >
            <Image
              src="/start-button.png"
              alt="Start"
              width={400}
              height={400}
              className="w-full h-auto drop-shadow-2xl"
              priority
            />
          </button>
        </div>
      </div>

      {/* Setlist Section */}
      <div
        className={`h-[100dvh] bg-black text-white transition-opacity duration-1000 overflow-y-auto ${
          showSetlist ? "opacity-100" : "opacity-0 pointer-events-none absolute inset-0"
        }`}
      >
        <div 
          className="container mx-auto px-[clamp(1.5rem,4vw,4rem)] py-[clamp(2rem,6vh,4rem)]"
          style={{ maxWidth: 'min(90vw, 1200px)' }}
        >
          {/* Header */}
          <div 
            className="text-center mb-[clamp(2rem,5vh,4rem)]"
          >
            <h1 
              className="font-bold mb-[clamp(0.5rem,2vh,1rem)] text-[#2a2ac9]"
              style={{ fontSize: 'clamp(2rem, 5vw + 1rem, 4rem)' }}
            >
              Setlist
            </h1>
            <p 
              className="text-gray-400"
              style={{ fontSize: 'clamp(0.875rem, 2vw + 0.5rem, 1.25rem)' }}
            >
              Tonight&apos;s Performance
            </p>
          </div>

          {/* Setlist Items */}
          <div 
            className="max-w-2xl mx-auto"
            style={{ gap: 'clamp(0.75rem, 2vh, 1.5rem)' }}
          >
            <div className="space-y-[clamp(0.75rem,2vh,1.5rem)]">
              {setlist.map((song, index) => (
                <div
                  key={index}
                  className="group relative bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-800 hover:border-[#2a2ac9] transition-all duration-300 hover:bg-gray-900/70"
                  style={{ 
                    padding: 'clamp(1rem, 3vw, 1.5rem)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 sm:gap-4">
                    <div className="flex items-center gap-[clamp(0.5rem,2vw,1rem)] min-w-0 flex-1">
                      <span 
                        className="text-[#2a2ac9] font-bold shrink-0"
                        style={{ 
                          fontSize: 'clamp(1rem, 2.5vw + 0.5rem, 1.5rem)',
                          minWidth: 'clamp(2.5rem, 5vw, 4rem)'
                        }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 
                        className="font-semibold text-white group-hover:text-[#2a2ac9] transition-colors duration-300 truncate"
                        style={{ fontSize: 'clamp(1rem, 2.5vw + 0.5rem, 1.75rem)' }}
                      >
                        {song.title}
                      </h3>
                    </div>
                    <span 
                      className="text-gray-400 shrink-0"
                      style={{ fontSize: 'clamp(0.75rem, 1.5vw + 0.5rem, 1rem)' }}
                    >
                      {song.duration}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Back Button */}
          <div 
            className="text-center"
            style={{ marginTop: 'clamp(2rem, 5vh, 4rem)' }}
          >
            <button
              onClick={() => setShowSetlist(false)}
              className="bg-[#2a2ac9] text-white rounded-full font-semibold hover:bg-[#1f1f9e] transition-colors duration-300 shadow-lg shadow-[#2a2ac9]/30"
              style={{ 
                padding: 'clamp(0.75rem, 2vw, 1rem) clamp(2rem, 5vw, 3rem)',
                fontSize: 'clamp(0.875rem, 1.5vw + 0.5rem, 1.125rem)'
              }}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
