import React from 'react';
import { Lock, Unlock } from 'lucide-react'; // 자물쇠 아이콘 가져오기

// ==================================================================================
// [Header 컴포넌트]
// 상단 메뉴바 전체를 담당하는 부분입니다.
// - currentPage: 현재 보고 있는 페이지 (home, intro, selector 등)
// - setCurrentPage: 페이지를 바꿀 때 사용하는 함수
// - isLoggedIn: 로그인 여부 (true/false)
// - setIsLoggedIn: 로그인 상태를 바꿀 때 사용하는 함수
// - setShowLoginModal: 로그인 창을 띄울 때 사용하는 함수
// ==================================================================================
const Header = ({ currentPage, setCurrentPage, isLoggedIn, setIsLoggedIn, setShowLoginModal }) => {
  
  // [네비게이션 스타일 함수]
  // 현재 보고 있는 메뉴(page)에 파란색 밑줄과 색상을 적용합니다.
  const navClass = (page) => 
    `cursor-pointer px-4 py-2 font-bold transition-colors ${
      currentPage === page 
      ? 'text-blue-400 border-b-2 border-blue-400' // 선택된 메뉴 스타일
      : 'text-slate-300 hover:text-white'          // 평소 스타일 (마우스 올리면 흰색)
    }`;

  return (
    // 헤더 전체 배경색(bg-slate-900)과 그림자(shadow-xl) 설정
    // sticky top-0: 스크롤을 내려도 상단에 고정됨
    <header className="bg-slate-900 text-white shadow-x1 sticky top-0 z-50 print:hidden">
      
      {/* 헤더 내부 컨텐츠 (가운데 정렬, 최대 너비 제한) */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        
        {/* ======================= [좌측: 로고 영역] ======================= */}
        <div className="flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
            {/* [로고 이미지 설정] 
               - src: 로고 파일 경로 (/images/jct.png) -> 파일명 변경 시 여기를 수정하세요!
               - className: 높이(h-10) 조절로 로고 크기를 변경할 수 있습니다.
            */}
            <img 
                src="/images/jct.png"  
                alt="JCT Logo" 
                className="h-10 w-auto object-contain" 
                onError={(e) => {
                    // 만약 이미지 파일이 없거나 깨졌을 때 실행되는 안전장치
                    e.target.style.display = 'none'; // 이미지는 숨기고
                    e.target.nextSibling.style.display = 'block'; // 아래 텍스트를 보여줌
                }}
            />
            {/* [비상용 텍스트 로고] (평소엔 hidden으로 숨겨져 있음) */}
            <div className="bg-blue-600 p-1.5 rounded hidden">
                <span className="font-black text-xl tracking-tighter">JCT</span>
            </div>
        </div>

        {/* ======================= [중앙: 메뉴바 영역] ======================= */}
        {/* 모바일 화면(md 이하)에서는 숨겨짐(hidden) */}
        <nav className="hidden md:flex space-x-6">
          {/* 각 메뉴를 클릭하면 해당 페이지('intro' 등)로 이동 */}
          <div className={navClass('intro')} onClick={() => setCurrentPage('intro')}>제품 소개</div>
          <div className={navClass('selector')} onClick={() => setCurrentPage('selector')}>제품 선정</div>
          <div className={navClass('used')} onClick={() => setCurrentPage('used')}>중고품</div>
          <div className={navClass('consumables')} onClick={() => setCurrentPage('consumables')}>소모품</div>
        </nav>

        {/* ======================= [우측: 로그인 버튼 영역] ======================= */}
        <div className="flex items-center space-x-3">
          {isLoggedIn ? (
            // [로그인 상태일 때] -> 초록색 ADMIN 버튼 (클릭 시 로그아웃)
            <button onClick={() => setIsLoggedIn(false)} className="flex items-center space-x-1 bg-green-600 px-3 py-1 rounded-full text-xs font-bold hover:bg-green-700 transition">
              <Unlock className="w-3 h-3" /> <span>ADMIN</span>
            </button>
          ) : (
            // [로그아웃 상태일 때] -> 회색 LOGIN 버튼 (클릭 시 로그인 모달 띄움)
            <button onClick={() => setShowLoginModal(true)} className="flex items-center space-x-1 bg-slate-700 px-3 py-1 rounded-full text-xs font-bold text-slate-300 hover:bg-slate-600 transition">
              <Lock className="w-3 h-3" /> <span>LOGIN</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
};

export default Header;