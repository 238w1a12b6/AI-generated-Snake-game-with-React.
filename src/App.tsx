import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Github, Music, Gamepad2, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#000] text-[#00FFFF] selection:bg-[#FF00FF]/40 font-sans p-4 md:p-8">
      {/* Background Static Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-[#00FFFF] animate-pulse" />
        <div className="absolute bottom-20 left-10 text-[8px] font-mono whitespace-pre opacity-50">
          [SYSTEM_LOG] BUFFERING_LATTICE... OK{"\n"}
          [SYSTEM_LOG] NEURAL_SYNC_LOADED... OK{"\n"}
          [SYSTEM_LOG] REFLEX_STREAM_BOOTING...
        </div>
      </div>

      <header className="mb-12 border-b-2 border-[#00FFFF] pb-4 flex justify-between items-end">
        <div className="space-y-1">
          <div className="text-[10px] uppercase tracking-[0.5em] opacity-60">SYSTEM_ID: X-99</div>
          <h1 className="text-5xl font-black uppercase tracking-tighter leading-none screen-tear">
            <span className="text-[#00FFFF]">GROOVE</span>
            <span className="text-[#FF00FF]">_SLITHER</span>
          </h1>
        </div>
        <div className="text-right hidden md:block">
          <div className="text-[10px] font-mono">STATUS: <span className="text-[#FF00FF] animate-pulse">OVERCLOCKING</span></div>
          <div className="text-[10px] font-mono">VERSION: 4.1.14-ALPHA</div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Module A: SYSTEM_INFO */}
        <aside className="lg:col-span-3 space-y-8">
          <section className="glitch-border p-4 bg-black/40">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-[#FF00FF]" />
              <h2 className="text-xs font-digital uppercase tracking-widest text-[#FF00FF]">CORE_METRICS</h2>
            </div>
            <div className="space-y-4 text-[11px] font-mono leading-tight">
              <div className="flex justify-between border-b border-[#00FFFF]/20 pb-1">
                <span>REFLEX_SYNC</span>
                <span className="text-[#FF00FF]">99.8%</span>
              </div>
              <div className="flex justify-between border-b border-[#00FFFF]/20 pb-1">
                <span>LATENCY_DRIVE</span>
                <span className="text-[#FF00FF]">0.02ms</span>
              </div>
              <div className="flex justify-between border-b border-[#00FFFF]/20 pb-1">
                <span>AUDIO_BUFFER</span>
                <span className="text-[#FF00FF]">READY</span>
              </div>
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-[10px] uppercase tracking-[0.4em] opacity-40 mb-4 px-2">MODULE_ATTACHMENTS</h3>
            {[
              { icon: Music, label: "SONIC_DRIVER", detail: "MAGENTA_FREQ" },
              { icon: Gamepad2, label: "GRID_CONTROLLER", detail: "CYAN_LOGIC" },
              { icon: Github, label: "SOURCE_LEAK", detail: "PRIVATE_ROOT" }
            ].map((mod, i) => (
              <div key={i} className="flex flex-col p-3 border border-[#00FFFF]/30 hover:border-[#FF00FF]/60 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <mod.icon className="w-3 h-3 text-[#FF00FF]" />
                  <span className="text-xs font-digital">{mod.label}</span>
                </div>
                <span className="text-[8px] font-mono opacity-40 mt-1 ml-6 uppercase">{mod.detail}</span>
              </div>
            ))}
          </section>
        </aside>

        {/* Module B: GRID_INTERFACE */}
        <section className="lg:col-span-6 flex flex-col items-center">
          <div className="w-full mb-4 px-4 flex justify-between items-center text-[10px] font-mono">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#00FFFF] animate-ping" />
              <span>LIVE_DATA_FEED</span>
            </div>
            <span>LOC: 20:20_GRID</span>
          </div>
          <div className="w-full glitch-border p-2 bg-[#00FFFF]/5">
            <SnakeGame />
          </div>
        </section>

        {/* Module C: FREQUENCY_DECODER */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="text-[10px] uppercase tracking-[0.4em] opacity-40 px-2">SIGNAL_DECODER</div>
          <MusicPlayer />
          
          <div className="glitch-border p-4 bg-black/80 font-mono text-[9px] leading-relaxed">
            <div className="mb-2 text-[#FF00FF]">{" >> "} WARNING: SENSORY_OVERLOAD_ACTIVE</div>
            <div className="opacity-60 italic">
              // DATA_INPUT_STREAMING...{"\n"}
              // ANALYZING_SOUND_WAVES...{"\n"}
              // MAPPING_GRID_VECTORS...{"\n"}
              // SYSTEM_STABLE_404
            </div>
          </div>
        </aside>

      </main>

      <footer className="mt-16 pt-8 border-t border-[#00FFFF]/20 flex flex-col md:flex-row justify-between gap-4">
        <div className="text-[10px] font-mono opacity-40">
          [PROPERTY_OF_NEON_ARCADE_RESEARCH_DIV]
        </div>
        <div className="flex gap-4">
          {['LICENSE', 'SECURITY', 'LOGS'].map(link => (
            <a key={link} href="#" className="text-[10px] font-mono hover:text-[#FF00FF] transition-all">[{link}]</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
