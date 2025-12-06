import React from 'react';
import { ChevronRight } from 'lucide-react';

const ProductIntroSection = () => {

  const products = [
    { 
      id: 'JWS', 
      title: '이동형 (Standalone)', 
      desc: '이동이 자유롭고 전원만 연결하면 어디서든 작업 가능. 소량 다품종 생산 최적화.', 
      image: '/images/jws.gif'  
    },
    { 
      id: 'JWF', 
      title: '고정형 (Fixed)', 
      desc: '기존 보유 용접 지그에 로봇을 설치하여 저비용 고효율 자동화 구축.', 
      image: '/images/jwf.png' 
    },
    { 
      id: 'JWT', 
      title: '정반형 (Table)', 
      desc: '독일 Siegmund 정반과 로봇 일체형 결합. 별도 지그 없이 정밀 세팅 가능.', 
      image: '/images/jwt.png' 
    },
    { 
      id: 'JWP', 
      title: '포터블 (Portable)', 
      desc: '사람이 들고 다닐 수 있는 초경량 타입. 선박 내부 및 협소 공간 작업용.', 
      image: '/images/jwp.png' 
    },
    { 
      id: 'JWG', 
      title: '겐트리 (Gantry)', 
      desc: 'X,Y,Z축 주행 레일을 통해 작업 반경을 무한대로 확장. 대형 구조물 특화.', 
      image: '/images/jwg.png' 
    },
    { 
      id: 'JWR', 
      title: '회전형 (Rotator)', 
      desc: '파이프 및 원통형 용접 특화. 로봇과 회전 포지셔너가 동기화되어 고품질 용접.', 
      image: '/images/jwr.png' 
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 bg-slate-50">
      <div className="text-center mb-16">
        <span className="text-blue-600 font-bold tracking-widest text-sm uppercase">JCT WelSystem</span>
        <h2 className="text-4xl font-black text-slate-900 mt-2 mb-4">표준화된 로봇 용접 솔루션</h2>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          현장의 다양한 작업 환경에 맞춰 6가지 표준 라인업을 제공합니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-slate-100 flex flex-col">
            {/* 사진 영역 */}
            <div className="h-64 bg-white relative p-4 flex items-center justify-center">
                {/* ✅ object-contain: 비율 유지하며 전체 보여주기
                    ✅ p-4: 사진 주변 여백 확보
                */}
                <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                        e.target.src = "https://placehold.co/600x400?text=Check+File+Name"; 
                        e.target.className = "w-full h-full object-cover opacity-50";
                    }}
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase shadow-md">
                    Series {item.id}
                </div>
            </div>

            {/* 텍스트 영역 */}
            <div className="p-8 flex-1 flex flex-col">
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {item.title}
              </h3>
              <p className="text-slate-500 leading-relaxed mb-6 flex-1">
                  {item.desc}
              </p>
              
              <div className="mt-auto flex items-center text-blue-600 font-bold cursor-pointer group/btn">
                <span>상세 스펙 보기</span>
                <ChevronRight className="w-5 h-5 ml-1 group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductIntroSection;