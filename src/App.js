import React, { useState } from 'react';
import { Lock, ShoppingCart, RefreshCw } from 'lucide-react';

import Header from './components/Header';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import ProductIntroSection from './components/ProductIntroSection';
import ProductSelectorSection from './components/ProductSelectorSection';
const PlaceholderPage = ({ title, icon }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
    <div className="bg-slate-100 p-8 rounded-full mb-6 animate-pulse">{icon}</div>
    <h2 className="text-3xl font-bold text-slate-900 mb-4">{title}</h2>
    <div className="bg-blue-50 text-blue-700 px-6 py-4 rounded-lg text-sm font-medium">서비스 준비 중입니다.</div>
  </div>
);

const JCTWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home'); 
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');

  const handleLogin = () => {
    if (passwordInput === 'jct' || passwordInput === '1234') {
      setIsLoggedIn(true);
      setShowLoginModal(false);
    } else {
      alert("비밀번호가 일치하지 않습니다. (Hint: jct)");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      <Header 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        setShowLoginModal={setShowLoginModal}
      />

      <main className="flex-1">
        {currentPage === 'home' && <HomeSection setCurrentPage={setCurrentPage} />}
        {currentPage === 'intro' && <ProductIntroSection />}
        {currentPage === 'selector' && <ProductSelectorSection isLoggedIn={isLoggedIn} setShowLoginModal={setShowLoginModal} />}
        {currentPage === 'used' && <PlaceholderPage title="중고품 거래 (Used Market)" icon={<RefreshCw className="w-16 h-16 text-slate-300" />} />}
        {currentPage === 'consumables' && <PlaceholderPage title="소모품 발주 (Consumables)" icon={<ShoppingCart className="w-16 h-16 text-slate-300" />} />}
      </main>

      <Footer />

      {showLoginModal && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm">
                <div className="text-center mb-6">
                    <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">관리자 로그인</h3>
                    <p className="text-sm text-slate-500 mt-2">대리점 및 임직원 전용 (비번: jct)</p>
                </div>
                <div className="space-y-4">
                    <input 
                        type="password" 
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" 
                        placeholder="비밀번호 입력" 
                        value={passwordInput} 
                        onChange={(e) => setPasswordInput(e.target.value)} 
                        onKeyDown={(e) => e.key === 'Enter' && handleLogin()} 
                    />
                    <button onClick={handleLogin} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 shadow-lg transition">로그인</button>
                    <button onClick={() => setShowLoginModal(false)} className="w-full text-slate-400 text-sm font-medium hover:text-slate-600">닫기</button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default JCTWebsite;