"use client"

import { useState } from "react" 
import { motion, AnimatePresence } from "framer-motion"

export default function CassiniWeb() {
  // 화면 상태 관리: 'hero'(시작화면) 또는 'setlist'(셋리스트화면)
  const [view, setView] = useState<"hero" | "setlist">("hero")

  // 곡 목록 데이터
  const setlist = [
    { title: "Arrival at Saturn", duration: "04:20" },
    { title: "Titan's Shadow", duration: "05:15" },
    { title: "Rings of Cassini", duration: "03:45" },
    { title: "The Grand Finale", duration: "06:10" },
    { title: "Deep Space Echo", duration: "04:55" },
  ]

  return (
    <main className="relative min-h-screen w-full bg-black text-white overflow-x-hidden">
      <AnimatePresence mode="wait">
        {view === "hero" ? (
          /* 1. 시작 화면 (HERO SECTION) */
          <motion.section
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative h-screen w-full flex flex-col items-center justify-end pb-[10vh]"
            style={{
              backgroundImage: "url('/start_bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed",
            }}
          >
            {/* START 버튼 */}
            <button
              onClick={() => setView("setlist")}
              className="z-20 transition-transform active:scale-95 hover:scale-105"
            >
              <img
                src="/start-button.png"
                alt="Start"
                className="w-[250px] md:w-[300px] h-auto drop-shadow-[0_0_20px_rgba(42,42,201,0.6)]"
              />
            </button>
          </motion.section>
        ) : (
          /* 2. 셋리스트 화면 (SETLIST VIEW) */
          <motion.section
            key="setlist"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen w-full bg-black py-20 px-6 flex flex-col items-center"
          >
            <h2 className="text-[#2a2ac9] text-5xl md:text-7xl font-black mb-16 tracking-tighter italic">
              SETLIST
            </h2>

            <div className="w-full max-w-2xl space-y-4">
              {setlist.map((track, index) => (
                <div 
                  key={index}
                  className="flex justify-between items-center border-b border-[#2a2ac9]/20 py-4 group hover:bg-[#2a2ac9]/5 px-4 transition-all"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-[#2a2ac9] font-mono text-xl italic">{(index + 1).toString().padStart(2, '0')}</span>
                    <span className="text-xl md:text-2xl font-bold tracking-tight uppercase">{track.title}</span>
                  </div>
                  <span className="text-gray-400 font-mono">{track.duration}</span>
                </div>
              ))}
            </div>

            {/* Back Button */}
            <button
              onClick={() => setView("hero")}
              className="mt-16 px-8 py-3 bg-[#2a2ac9] text-white rounded-full font-semibold hover:bg-[#1f1f9e] transition-colors duration-300 shadow-lg shadow-[#2a2ac9]/30"
            >
              Back to Home
            </button>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  )
}
