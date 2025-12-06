import React, { useState, useMemo, useRef } from 'react';
import { Settings, Menu, Lock, ShoppingCart, CheckCircle, ChevronRight, Printer, RefreshCw, ArrowUpDown } from 'lucide-react';
import { MODELS_DB } from '../data/models'; 

// =========================================================
// [메인 컴포넌트] 제품 선정 화면 전체
// =========================================================
const ProductSelectorSection = ({ isLoggedIn, setShowLoginModal }) => {
  const [activeTab, setActiveTab] = useState('wizard'); 
  const [filterSeries, setFilterSeries] = useState('ALL');
  const [sortBy, setSortBy] = useState('recommend'); // ✅ 정렬 상태 추가 (기본: 추천순)

  // [리스트 모드] 필터링 + 정렬된 모델 목록
  const filteredModels = useMemo(() => {
    // 1. 필터링 (시리즈별)
    let result = filterSeries === 'ALL' 
      ? [...MODELS_DB] 
      : MODELS_DB.filter(m => m.series === filterSeries);

    // 2. 정렬 로직 적용
    if (sortBy === 'priceAsc') {
      // 낮은 가격순
      result.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === 'priceDesc') {
      // 높은 가격순
      result.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sortBy === 'newest') {
      // 최신순 (ID 역순으로 가정 - 실제 날짜 데이터가 있다면 날짜 기준으로 수정 가능)
      result.sort((a, b) => b.id.localeCompare(a.id));
    }
    // 'recommend'는 DB에 적힌 순서 그대로 (기본값)

    return result;
  }, [filterSeries, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-center mb-10">
        <div className="bg-white p-1.5 rounded-xl shadow-sm border border-slate-200 inline-flex">
          <button onClick={() => setActiveTab('wizard')} className={`px-6 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center ${activeTab === 'wizard' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}>
            <Settings className="w-4 h-4 mr-2" /> 용도별 선정 (가이드)
          </button>
          <button onClick={() => setActiveTab('catalog')} className={`px-6 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center ${activeTab === 'catalog' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}>
            <Menu className="w-4 h-4 mr-2" /> 제품별 선정 (리스트)
          </button>
        </div>
      </div>

      {activeTab === 'wizard' ? (
        <SolutionWizard isLoggedIn={isLoggedIn} setShowLoginModal={setShowLoginModal} />
      ) : (
        <div>
          {/* ✅ 필터 및 정렬 컨트롤러 영역 */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            {/* 시리즈 필터 버튼 */}
            <div className="flex overflow-x-auto gap-2 pb-2 no-scrollbar w-full md:w-auto">
              {['ALL', 'JWS', 'JWF', 'JWT'].map(series => (
                <button 
                  key={series}
                  onClick={() => setFilterSeries(series)}
                  className={`px-5 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-all ${filterSeries === series ? 'bg-blue-600 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                >
                  {series === 'ALL' ? '전체 보기' : series + ' 시리즈'}
                </button>
              ))}
            </div>

            {/* 정렬 선택 박스 (Dropdown) */}
            <div className="flex items-center space-x-2 min-w-fit">
                <span className="text-sm text-slate-500 font-bold flex items-center"><ArrowUpDown className="w-3 h-3 mr-1"/> 정렬:</span>
                <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none font-medium cursor-pointer hover:border-blue-400 transition-colors"
                >
                    <option value="recommend">추천순 (기본)</option>
                    <option value="newest">최신순 (신제품)</option>
                    <option value="priceAsc">낮은 가격순</option>
                    <option value="priceDesc">높은 가격순</option>
                </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModels.map((model, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden flex flex-col hover:border-blue-400 transition-colors group">
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="text-xs font-bold text-blue-600 mb-1">{model.series} SERIES</div>
                      <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors">{model.id}</h3>
                    </div>
                    <div className="bg-slate-100 text-slate-500 px-2 py-1 rounded text-xs font-bold">{model.type}</div>
                  </div>
                  
                  <div className="space-y-2 text-sm text-slate-600 mb-6 flex-1">
                    <div className="flex justify-between border-b border-slate-50 pb-1">
                      <span className="text-slate-400">Robot</span> <span className="font-semibold">{model.robot}</span>
                    </div>
                    <div className="flex justify-between items-start border-b border-slate-50 pb-1">
                      <span className="text-slate-400 shrink-0 mr-2">Welder</span> 
                      <span className="font-semibold text-right break-words flex-1">{model.welder}</span>
                    </div>
                    <p className="text-xs mt-3 text-slate-500 leading-relaxed line-clamp-2">{model.desc}</p>
                  </div>
                  
                  <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center">
                    {isLoggedIn ? (
                      <div>
                        <div className="text-xs text-slate-400 font-bold">25년 소비자가</div>
                        <div className="text-xl font-black text-slate-900">₩ {model.price.toLocaleString()}</div>
                      </div>
                    ) : (
                      <div onClick={() => setShowLoginModal(true)} className="flex items-center space-x-2 text-slate-400 cursor-pointer hover:text-blue-500 transition w-full">
                        <Lock className="w-4 h-4" /> <span className="text-sm font-bold underline">가격 확인 (로그인)</span>
                      </div>
                    )}
                    {isLoggedIn && <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 shadow"><ShoppingCart className="w-4 h-4" /></button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// =========================================================
// [서브 컴포넌트] 용도별 선정 마법사 (Wizard)
// =========================================================
const SolutionWizard = ({ isLoggedIn, setShowLoginModal }) => {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState({
    industry: '', materialType: '', thickness: '', mobilityCategory: '', mobilityType: '', reachRequired: '', gapPrecision: '', welderBrand: ''
  });
  const printRef = useRef();

  const handleSelect = (key, value) => {
    setSelections(prev => ({ ...prev, [key]: value }));
    setTimeout(() => setStep(prev => prev + 1), 100); 
  };

  const handlePrint = () => {
      window.print();
  };

  const getProposals = () => {
    const proposals = [];
    
    // 1. 시리즈 결정
    let targetSeries = 'JWS'; 
    if (selections.mobilityCategory === 'fixed') {
      targetSeries = selections.reachRequired === 'table' ? 'JWT' : 'JWF';
    } else {
      if (selections.mobilityType === 'portable') targetSeries = 'JWP';
      else if (selections.mobilityType === 'gantry') targetSeries = 'JWG';
      else targetSeries = 'JWS';
    }

    // 2. 추천 조합 (센서) 로직
    let recommendedSensor = "센서 미포함 (기본 사양)";
    
    if (selections.gapPrecision === 'high_error') {
        recommendedSensor = "레이저비전 + 아크 + 터치";
    } else if (selections.gapPrecision === 'medium_error') {
        recommendedSensor = "아크 센서 + 터치 센싱";
    } 

    // 3. 브랜드 및 사양 결정
    let recommendHighSpec = false;
    if (selections.materialType === 'aluminum' || selections.materialType === 'sus' || selections.thickness === 'thick' || selections.thickness === 'ultra_thick') {
        recommendHighSpec = true;
    }

    const brandMap = { 'Fronius': 'F', 'ESAB': 'E', 'Daihen': 'D', 'Hyosung': 'H' };
    let targetBrandChar = brandMap[selections.welderBrand] || (recommendHighSpec ? 'F' : 'E');
    
    const matches = MODELS_DB.filter(m => m.series === targetSeries);
    
    // [1] Best Fit 찾기
    let bestFit = matches.find(m => m.id.includes(targetBrandChar));
    if (!bestFit && recommendHighSpec) bestFit = matches.find(m => m.id.includes('D') || m.id.includes('F'));
    if (!bestFit) bestFit = matches[0];

    if (bestFit) {
        proposals.push({ 
            ...bestFit, 
            badge: "Best Fit", 
            title: "전문가 추천 모델", 
            reason: recommendHighSpec 
                ? "선택하신 소재 및 두께에 최적화된 고성능 시스템" 
                : "선택하신 작업 환경에 최적화된 표준 모델",
            sensor: recommendedSensor 
        });
    }

    // [2] Economic 찾기
    const economic = matches.reduce((prev, curr) => (prev.price || 999999999) < (curr.price || 999999999) ? prev : curr, matches[0]);
    if (economic && economic.id !== bestFit?.id) {
        if (selections.thickness !== 'ultra_thick') { 
             proposals.push({ 
                 ...economic, 
                 badge: "Economic", 
                 title: "실속형 모델", 
                 reason: "초기 도입 비용을 절감할 수 있는 가성비 솔루션",
                 sensor: recommendedSensor 
            });
        }
    }

    // [3] Premium 찾기
    let premium = matches.find(m => m.type === 'High-End' || m.type === 'Premium' || m.welder.includes('CMT') || m.welder.includes('Fronius'));
    if (!premium) {
        premium = matches.reduce((prev, curr) => (prev.price || 0) > (curr.price || 0) ? prev : curr, matches[0]);
    }
    
    if (premium && premium.id !== bestFit?.id && premium.id !== economic?.id) {
        proposals.push({ 
            ...premium, 
            badge: "Premium", 
            title: "하이엔드 모델", 
            reason: "최상의 품질과 연속 작업을 보장하는 최고급 사양",
            sensor: recommendedSensor 
        });
    }

    return proposals;
  };

  const baseSteps = [
    {
      id: 'industry', title: "1. 산업군", question: "어떤 산업 분야의 제품을 생산하십니까?",
      key: 'industry',
      options: [
        { value: 'ship', label: '조선 / 해양 플랜트', desc: '선박 블록, 파이프 등 (JWS/JWP 추천)' },
        { value: 'defense', label: '방위 산업 (방산)', desc: '전차, 발사대 등 고강도 부품' },
        { value: 'auto', label: '자동차 / 특장차', desc: '차체 프레임, 적재함 등 (JWT/JWG 추천)' },
        { value: 'general', label: '일반 제조 / 임가공', desc: '다품종 소량 생산 부품' },
      ]
    },
    {
      id: 'material', title: "2. 소재 (모재)", question: "주로 용접하는 금속의 종류는?",
      key: 'materialType',
      options: [
        { value: 'mild_steel', label: '일반 철 / 연강 (Mild Steel)', desc: '가장 일반적인 재질 (SS400 등)' },
        { value: 'sus', label: '스테인리스 (Stainless)', desc: '녹 방지 필요, 펄스(Pulse) 용접 권장' },
        { value: 'aluminum', label: '알루미늄 (Aluminum)', desc: '용접 난이도 높음, 고성능 장비 필수' },
        { value: 'galvanized', label: '아연도금강판 (GI/GA)', desc: '스패터 저감 기능(Low Spatter) 필요' },
      ]
    },
    {
      id: 'thickness', title: "3. 두께", question: "주요 작업 자재의 두께(T)는?",
      key: 'thickness',
      options: [
        { value: 'thin', label: '박판 (3.0mm 이하)', desc: '자동차 부품, 케이스 등 (350A 공냉 충분)' },
        { value: 'medium', label: '중판 (3.2mm ~ 9.0mm)', desc: '일반 기계 프레임, 파이프 (350~400A)' },
        { value: 'thick', label: '후판 (9.0mm ~ 25.0mm)', desc: '건설기계, 중장비 부품 (500A 수냉 필수)' },
        { value: 'ultra_thick', label: '극후판 (25.0mm 이상)', desc: '조선 블록, 대형 플랜트 (고부하 수냉)' },
      ]
    },
    {
      id: 'mobility_category', title: "4. 이동성", question: "로봇의 이동이 필요합니까?",
      key: 'mobilityCategory',
      options: [
        { value: 'mobile', label: '네, 이동이 필요합니다', desc: '제품이 크거나 여러 구역 작업' },
        { value: 'fixed', label: '아니오, 고정해서 씁니다', desc: '지그/정반 위 반복 생산' },
      ]
    }
  ];

  const getSteps = () => {
    let steps = [...baseSteps];

    if (selections.mobilityCategory === 'mobile') {
      steps.push({
        id: 'mobilityType', title: "5. 이동 방식", question: "어떤 이동 방식을 선호하십니까?",
        key: 'mobilityType',
        options: [
          { value: 'cart', label: '독립이동형 (JWS)', desc: '바퀴 달린 카트, 가장 범용적' },
          { value: 'portable', label: '포터블형 (JWP)', desc: '핸드캐리, 협소 공간용' },
          { value: 'gantry', label: '겐트리형 (JWG)', desc: '레일 주행, 대형물 용접' }
        ]
      });
    } else if (selections.mobilityCategory === 'fixed') {
      steps.push({
        id: 'reachRequired', title: "5. 고정 방식", question: "어떤 고정 방식을 선호하십니까?",
        key: 'reachRequired',
        options: [
          { value: 'jig', label: '지정설치형 (JWF)', desc: '기존 지그 활용, 실속형' },
          { value: 'table', label: '정반일체형 (JWT)', desc: '전용 정반 포함, 정밀형' }
        ]
      });
    }

    steps.push({
      id: 'gapPrecision', title: "6. 정밀도 (오차)", question: "제품의 오차(Gap) 수준은?",
      key: 'gapPrecision',
      options: [
        { value: 'high_error', label: '오차 큼 (>3mm)', desc: '레이저 비전 센서 권장' },
        { value: 'medium_error', label: '보통 (1~3mm)', desc: '아크 센서/터치 센싱으로 커버' },
        { value: 'precise', label: '정밀함 (<1mm)', desc: '기본 터치 센싱만으로 가능' },
      ]
    });

    steps.push({
      id: 'welderBrand', title: "7. 브랜드", question: "선호하는 용접기 제조사는?",
      key: 'welderBrand',
      options: [
        { value: 'ESAB', label: 'ESAB (스웨덴)', desc: '글로벌 표준, 강력한 내구성' },
        { value: 'Hyosung', label: '효성 (국산)', desc: '유지보수 용이, 가성비 우수' },
        { value: 'Daihen', label: 'Daihen (일본)', desc: '아시아 표준, 정밀 제어' },
        { value: 'Fronius', label: 'Fronius (오스트리아)', desc: '최고급 사양, CMT 기능' }
      ]
    });

    return steps;
  };

  const finalSteps = getSteps();
  const currentStepData = finalSteps[step];

  if (step < finalSteps.length) {
    return (
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col md:flex-row min-h-[500px]">
            <div className="hidden md:block w-72 bg-slate-50 border-r border-slate-200 p-6">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Configuration Process</div>
                <div className="space-y-4">
                    {finalSteps.map((s, idx) => (
                        <div key={idx} className={`flex items-center space-x-3 ${idx === step ? 'text-blue-600' : 'text-slate-400'}`}>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${idx === step ? 'bg-blue-100' : idx < step ? 'bg-green-100 text-green-600' : 'bg-slate-200'}`}>
                                {idx < step ? <CheckCircle className="w-4 h-4" /> : idx + 1}
                            </div>
                            <span className={`text-sm ${idx === step ? 'font-bold' : ''} truncate`}>{s.title}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 p-6 md:p-10 flex flex-col">
                <div className="mb-8">
                    <span className="inline-block bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded mb-2">STEP {step + 1}</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{currentStepData.title}</h2>
                    <p className="text-lg text-slate-600 mt-2">{currentStepData.question}</p>
                </div>
                <div className="grid gap-3 md:grid-cols-1 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
                    {currentStepData.options.map((opt) => (
                        <button 
                            key={opt.value} 
                            onClick={() => handleSelect(currentStepData.key, opt.value)} 
                            className="group relative flex items-start p-5 rounded-xl border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 text-left w-full"
                        >
                            <div className="flex-1">
                                <div className="font-bold text-lg text-slate-800 group-hover:text-blue-700 flex items-center">{opt.label}</div>
                                <div className="text-slate-500 text-sm mt-1 group-hover:text-slate-600">{opt.desc}</div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-300 absolute right-4 top-1/2 -translate-y-1/2 group-hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                    ))}
                </div>
                <div className="mt-auto pt-8 flex justify-between border-t border-slate-100">
                    {step > 0 ? (
                        <button onClick={() => setStep(prev => prev - 1)} className="text-slate-500 hover:text-slate-800 font-medium px-4 py-2">&larr; 이전 단계</button>
                    ) : <div></div>}
                </div>
            </div>
        </div>
    );
  } else {
    const results = getProposals();
    return (
      <div className="max-w-6xl mx-auto" ref={printRef}>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">고객 맞춤 제안서</h2>
          <p className="text-slate-500">선택하신 작업 환경과 요구사항을 분석하여 도출된 최적의 솔루션입니다.</p>
        </div>
        
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-center">
            <div><span className="text-slate-400 font-bold block">산업군</span>{selections.industry === 'ship' ? '조선/해양' : selections.industry === 'auto' ? '자동차' : '일반제조'}</div>
            <div><span className="text-slate-400 font-bold block">이동성</span>{selections.mobilityCategory === 'mobile' ? '이동형' : '고정형'}</div>
            <div><span className="text-slate-400 font-bold block">정밀도</span>{selections.gapPrecision === 'high_error' ? '오차 큼' : '정밀함'}</div>
            <div><span className="text-slate-400 font-bold block">브랜드</span>{selections.welderBrand}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {results.map((prop, idx) => (
            <div key={idx} className={`relative bg-white rounded-2xl overflow-hidden flex flex-col ${idx === 0 ? 'border-2 border-blue-500 shadow-xl ring-4 ring-blue-50' : 'border border-slate-200 shadow-sm'}`}>
              <div className={`py-2 px-4 text-center font-bold text-sm text-white ${idx === 0 ? 'bg-blue-600' : idx === 1 ? 'bg-green-600' : 'bg-slate-800'}`}>
                {prop.badge}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-bold text-slate-400 mb-1">{prop.title}</div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-1">{prop.id}</h3>
                <p className="text-sm font-medium text-blue-600 mb-4">{prop.series} Series</p>
                
                <div className="bg-slate-50 rounded-lg p-4 mb-6 text-center">
                    <div className="text-xs text-slate-400 font-bold mb-1">예상 견적가 (VAT 별도)</div>
                    {isLoggedIn ? (
                        <div className="text-2xl font-black text-slate-900">₩ {prop.price ? prop.price.toLocaleString() : '가격문의'}</div>
                    ) : (
                        <div onClick={() => setShowLoginModal(true)} className="flex flex-col items-center justify-center cursor-pointer group">
                            <Lock className="w-5 h-5 text-slate-400 mb-1 group-hover:text-blue-500" />
                            <span className="text-xs font-bold text-slate-400 underline group-hover:text-blue-500">로그인하여 가격 확인</span>
                        </div>
                    )}
                </div>

                <div className="space-y-3 text-sm text-slate-600 flex-1">
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                        <span>Robot</span> <span className="font-bold">{prop.robot}</span>
                    </div>
                    <div className="flex justify-between items-start border-b border-slate-100 pb-2">
                        <span className="text-slate-400 shrink-0 mr-2">Welder</span> 
                        <span className="font-bold text-right break-words flex-1">{prop.welder}</span>
                    </div>
                    {/* ✅ 추가됨: 추천 센서 정보 표시 */}
                    <div className="flex justify-between items-start border-b border-slate-100 pb-2">
                        <span className="text-slate-400 shrink-0 mr-2">추천조합<br/><span className="text-[10px]">(견적미포함)</span></span> 
                        <span className="font-bold text-right text-purple-600 break-words flex-1">{prop.sensor}</span>
                    </div>
                    <p className="text-xs bg-blue-50 p-3 rounded text-blue-800 leading-relaxed mt-2">
                        <span className="font-bold">Point:</span> {prop.desc}
                    </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12 flex justify-center space-x-4 print:hidden">
          <button onClick={() => setStep(0)} className="text-slate-500 hover:text-slate-800 font-bold flex items-center px-6 py-3 rounded-lg hover:bg-slate-100">
            <RefreshCw className="w-4 h-4 mr-2" /> 다시 선택하기
          </button>
          <button onClick={handlePrint} className="bg-slate-900 text-white font-bold flex items-center px-8 py-3 rounded-lg hover:bg-slate-800 shadow-lg">
            <Printer className="w-4 h-4 mr-2" /> 견적서 출력
          </button>
        </div>
      </div>
    );
  }
};

export default ProductSelectorSection;