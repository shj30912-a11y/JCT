import React from 'react';
import { Settings, ChevronRight } from 'lucide-react';

const HomeSection = ({ setCurrentPage }) => (
  <div className="bg-slate-900 text-white relative overflow-hidden h-[calc(100vh-64px)] flex items-center">
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1531297461136-82lw9b28f752?auto=format&fit=crop&w=1600')] bg-cover bg-center opacity-30 blur-sm scale-105"></div>
    <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
      <div className="inline-block bg-blue-600/20 text-blue-300 px-4 py-1 rounded-full text-sm font-bold mb-6 border border-blue-500/30">Next Generation Welding Automation</div>
      <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter leading-tight">
        WE BUILD <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">SMART ROBOTICS</span>
      </h1>
      <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
        JCT 협동로봇 용접 시스템은 현장의 인력난을 해소하고,<br/>
        균일한 품질의 생산성을 제공하는 가장 현실적인 솔루션입니다.
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-4">
        <button onClick={() => setCurrentPage('intro')} className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-full font-bold text-xl transition transform hover:scale-105 shadow-xl flex items-center justify-center">
          제품 라인업 보기 <ChevronRight className="ml-2 w-6 h-6" />
        </button>
        <button onClick={() => setCurrentPage('selector')} className="bg-white/5 hover:bg-white/10 text-white px-10 py-5 rounded-full font-bold text-xl transition backdrop-blur-md border border-white/20 flex items-center justify-center">
          <Settings className="mr-2 w-6 h-6" /> 견적 시뮬레이션
        </button>
      </div>
    </div>
  </div>
);

export default HomeSection;