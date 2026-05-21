"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function Home() {
  // Application Views: 'home' | 'assembly' | 'mission1' | 'mission2' | 'certificate'
  const [view, setView] = useState("home");
  const [step, setStep] = useState(1);
  const [zoom, setZoom] = useState(1.0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [studentName, setStudentName] = useState("레고 마스터");
  
  // LocalStorage backed brain-storming notes
  const [notes1, setNotes1] = useState("");
  const [notes2, setNotes2] = useState("");
  
  // Upgrade choices
  const [selectedIdea1, setSelectedIdea1] = useState(null);
  const [selectedIdea2, setSelectedIdea2] = useState(null);

  // Load notes from localStorage on client side mount
  useEffect(() => {
    const savedNotes1 = localStorage.getItem("lego_spike_notes1");
    const savedNotes2 = localStorage.getItem("lego_spike_notes2");
    const savedName = localStorage.getItem("lego_spike_student_name");
    
    if (savedNotes1) setNotes1(savedNotes1);
    if (savedNotes2) setNotes2(savedNotes2);
    if (savedName) setStudentName(savedName);
  }, []);

  // Save notes to localStorage
  const handleSaveNotes1 = (val) => {
    setNotes1(val);
    localStorage.setItem("lego_spike_notes1", val);
  };

  const handleSaveNotes2 = (val) => {
    setNotes2(val);
    localStorage.setItem("lego_spike_notes2", val);
  };

  const handleSaveName = (val) => {
    setStudentName(val);
    localStorage.setItem("lego_spike_student_name", val);
  };

  // Zoom controls
  const zoomIn = () => setZoom(prev => Math.min(prev + 0.25, 3.0));
  const zoomOut = () => setZoom(prev => Math.max(prev - 0.25, 1.0));
  const resetZoom = () => setZoom(1.0);

  // Navigation handlers
  const handleNextStep = () => {
    if (step < 24) {
      setStep(prev => prev + 1);
      resetZoom();
    } else {
      // Completed step 24 -> Transition to Mission 1
      setView("mission1");
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
      resetZoom();
    } else {
      setView("home");
    }
  };

  // Pre-configured Mission Upgrade Ideas
  const mission1Ideas = [
    { id: 1, title: "집게 로봇 집게 팔", desc: "두 개의 톱니 기어형 집게를 사용하여 데이터칩 좌우를 강하고 정밀하게 움켜쥔 뒤 로봇 본체를 회전하여 옮깁니다." },
    { id: 2, title: "지게차식 모터 리프트", desc: "데이터칩 하단의 틈새로 얇은 프레임을 집어넣은 뒤, 라지 모터의 힘으로 수직 상승시켜 고정 및 이동시킵니다." },
    { id: 3, title: "자석 흡착식 탑 크레인", desc: "로봇 윗부분에 끈과 도르래 모듈을 설치하여 아래로 내린 뒤 데이터칩을 위에서 낚아올리듯 걸어 고정시킵니다." }
  ];

  const mission2Ideas = [
    { id: 1, title: "초강력 불도저 프레임", desc: "조립된 로봇 정면에 넓고 튼튼한 범퍼 프레임을 보강하여 주행하는 힘으로 장애물을 옆이나 앞으로 밀어 치웁니다." },
    { id: 2, title: "지렛대 원리 리프터", desc: "중형 모터 1개와 연결된 회전축 빔을 활용하여 장애물 하단을 걸치고 앞바퀴를 지렛대로 삼아 위로 번쩍 들어올립니다." },
    { id: 3, title: "윈치 앤 풀 케이블 구동", desc: "레고 테크닉 줄과 갈고리 부품을 활용해 무거운 장애물 중심부에 고정시키고, 후진 및 윈치를 감아 끌고 나갑니다." }
  ];

  // Auto-populates brainstorming notes with design ideas
  const selectIdeaForNotes1 = (idea) => {
    setSelectedIdea1(idea.id);
    const textToAdd = `[선택한 아이디어: ${idea.title}]\n- 동작 방식: ${idea.desc}\n- 모터 연동: 모터를 회전시켜 제어 예정.`;
    handleSaveNotes1(textToAdd);
  };

  const selectIdeaForNotes2 = (idea) => {
    setSelectedIdea2(idea.id);
    const textToAdd = `[선택한 아이디어: ${idea.title}]\n- 동작 방식: ${idea.desc}\n- 모터 연동: 기어의 힘을 높여 장애물 극복.`;
    handleSaveNotes2(textToAdd);
  };

  // Certificate printing
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="flex flex-col min-h-screen text-slate-100 bg-[#090d16] font-sans selection:bg-yellow-400 selection:text-slate-900 transition-all duration-300">
      
      {/* Dynamic Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 border-b bg-slate-950/80 backdrop-blur-md border-slate-800/80">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView("home")}>
          <div className="w-10 h-10 rounded-xl bg-yellow-400 flex items-center justify-center font-bold text-slate-950 text-xl shadow-[0_0_15px_rgba(255,207,0,0.5)] glow-yellow">
            S
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-white flex items-center gap-1 sm:gap-2">
              <span>SPIKE PRIME</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-yellow-400 border border-slate-700 font-semibold hidden sm:inline">
                마스터 에디션
              </span>
            </h2>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest hidden sm:block">Lego Robot Builder Guide</p>
          </div>
        </div>

        {/* Global Navigation links */}
        <nav className="flex items-center gap-2">
          <button 
            onClick={() => setView("home")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${view === 'home' ? 'bg-slate-800 text-yellow-400 border border-slate-700' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'}`}
          >
            홈
          </button>
          <button 
            onClick={() => { setView("assembly"); }}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${view === 'assembly' ? 'bg-slate-800 text-yellow-400 border border-slate-700' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'}`}
          >
            조립 가이드
          </button>
          <button 
            onClick={() => setView("mission1")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${view === 'mission1' ? 'bg-slate-800 text-yellow-400 border border-slate-700' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'}`}
          >
            미션 1
          </button>
          <button 
            onClick={() => setView("mission2")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${view === 'mission2' ? 'bg-slate-800 text-yellow-400 border border-slate-700' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'}`}
          >
            미션 2
          </button>
          {notes1 && notes2 && (
            <button 
              onClick={() => setView("certificate")}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${view === 'certificate' ? 'bg-yellow-400 text-slate-950 shadow-[0_0_15px_rgba(255,207,0,0.4)]' : 'bg-slate-900/60 text-yellow-300 border border-yellow-500/30 hover:bg-yellow-500/10'}`}
            >
              🏅 수료증
            </button>
          )}
        </nav>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col p-4 sm:p-6 md:p-8 max-w-7xl mx-auto w-full">
        
        {/* VIEW 1: HOME/WELCOME VIEW */}
        {view === "home" && (
          <div className="flex-1 flex flex-col justify-center items-center py-8">
            {/* Hero Card */}
            <div className="w-full glass-panel rounded-3xl p-8 md:p-12 text-center relative overflow-hidden mb-8 border border-slate-800/80 shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-cyan-400 to-purple-400"></div>
              
              <span className="px-3 py-1 text-xs font-semibold tracking-widest text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 rounded-full uppercase mb-4 inline-block animate-pulse">
                Interactive Studio
              </span>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4">
                레고 스파이크 프라임<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-300">
                  로봇 조립 및 미션 가이드
                </span>
              </h1>
              
              <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
                스마트 기기와 태블릿을 들고 페이지를 넘기며 멋진 로봇을 만들고,
                장애물 극복 및 데이터칩 회수를 위한 맞춤형 하드웨어 업그레이드 미션에 도전해 보세요!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={() => { setView("assembly"); setStep(1); }}
                  className="w-full sm:w-auto px-8 py-4 bg-yellow-400 text-slate-950 font-bold rounded-2xl hover:bg-yellow-300 transition-all hover:scale-105 shadow-[0_4px_25px_rgba(255,207,0,0.4)] flex items-center justify-center gap-2 group text-lg"
                >
                  <span>로봇 조립 시작하기</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </button>
                
                <button
                  onClick={() => setView("mission1")}
                  className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800/80 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 text-lg"
                >
                  <span>미션 바로 도전하기</span>
                </button>
              </div>
            </div>

            {/* Quick Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              
              {/* Assembly Card */}
              <div className="glass-panel hover:border-yellow-400/40 transition-all duration-300 rounded-2xl p-6 relative overflow-hidden group">
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-all">
                  ⚙️
                </div>
                <h3 className="text-xl font-bold text-white mb-2">1. 24단계 상세 조립</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  1번 도안부터 24번 도안까지 한 장씩 태블릿 화면을 슬라이드하며 손쉽게 로봇을 조립합니다. 단계별 부품 목록을 꼼꼼하게 살필 수 있는 확대경 기능을 탑재하고 있습니다.
                </p>
                <button onClick={() => { setView("assembly"); setStep(1); }} className="text-yellow-400 text-sm font-semibold hover:underline flex items-center gap-1">
                  조립 시작하기 ➔
                </button>
              </div>

              {/* Mission 1 Card */}
              <div className="glass-panel hover:border-cyan-400/40 transition-all duration-300 rounded-2xl p-6 relative overflow-hidden group">
                <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-all">
                  💾
                </div>
                <h3 className="text-xl font-bold text-white mb-2">2. 미션 1: 데이터칩 회수</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  로봇 조립이 끝난 뒤 주어지는 첫 번째 실전 프로젝트입니다. 납작하고 깨지기 쉬운 데이터칩을 안전하게 집어 올려 이동할 수 있도록 그리퍼 팔 모듈을 업그레이드 설계합니다.
                </p>
                <button onClick={() => setView("mission1")} className="text-cyan-400 text-sm font-semibold hover:underline flex items-center gap-1">
                  미션 가이드 보기 ➔
                </button>
              </div>

              {/* Mission 2 Card */}
              <div className="glass-panel hover:border-purple-400/40 transition-all duration-300 rounded-2xl p-6 relative overflow-hidden group">
                <div className="w-12 h-12 rounded-xl bg-purple-400/10 border border-purple-400/20 text-purple-400 flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-all">
                  🚧
                </div>
                <h3 className="text-xl font-bold text-white mb-2">3. 미션 2: 장애물 밀어내기</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  두 번째 업그레이드 챌린지입니다. 주행 경로를 가로막은 무거운 철판 장애물을 안전한 위치로 들어올리거나 밀어서 제거해 주행 코스를 개척하는 범퍼와 리프터 모듈을 설계합니다.
                </p>
                <button onClick={() => setView("mission2")} className="text-purple-400 text-sm font-semibold hover:underline flex items-center gap-1">
                  미션 가이드 보기 ➔
                </button>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 2: ASSEMBLY SLIDE VIEWER VIEW */}
        {view === "assembly" && (
          <div className="flex-1 flex flex-col md:flex-row gap-6">
            
            {/* Left side: Main Image Area */}
            <div className="flex-1 flex flex-col">
              
              {/* Toolbar & Progress Info */}
              <div className="flex items-center justify-between mb-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-yellow-400 text-slate-950 font-bold px-2 py-1 rounded-md">STEP {step}</span>
                  <span className="text-xs font-semibold text-slate-300">전체 24단계 중</span>
                </div>
                
                {/* Zoom Controls */}
                <div className="flex items-center gap-1">
                  <button 
                    onClick={zoomOut}
                    disabled={zoom <= 1.0}
                    className="p-1 px-2.5 rounded-md bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-50 text-xs font-bold"
                    title="축소"
                  >
                    －
                  </button>
                  <span className="text-xs px-2 font-mono text-slate-300 bg-slate-950 py-0.5 rounded border border-slate-800">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button 
                    onClick={zoomIn}
                    disabled={zoom >= 3.0}
                    className="p-1 px-2.5 rounded-md bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-50 text-xs font-bold"
                    title="확대"
                  >
                    ＋
                  </button>
                  {zoom > 1.0 && (
                    <button 
                      onClick={resetZoom}
                      className="ml-1 p-1 px-2 rounded-md bg-slate-800 text-yellow-400 hover:bg-slate-700 text-xs font-semibold"
                    >
                      초기화
                    </button>
                  )}
                </div>
              </div>

              {/* Main Image Container */}
              <div className="relative flex-1 flex items-center justify-center min-h-[450px] bg-slate-950 border border-slate-800 rounded-3xl overflow-auto group">
                <div 
                  className="zoomable-image p-6 flex justify-center items-center w-full h-full"
                  style={{ 
                    transform: `scale(${zoom})`,
                    transformOrigin: "center center"
                  }}
                >
                  <img
                    src={`/drawings/${step}.png`}
                    alt={`Lego Spike Prime Assembly Drawing Step ${step}`}
                    className="max-w-full max-h-[60vh] object-contain rounded-xl select-none"
                    draggable="false"
                  />
                </div>
                
                {/* Zoom guide overlay helper */}
                {zoom > 1.0 && (
                  <div className="absolute bottom-4 right-4 bg-slate-950/80 border border-slate-800 text-[10px] text-slate-400 px-3 py-1.5 rounded-full pointer-events-none backdrop-blur-sm">
                    💡 터치하거나 마우스 휠 스크롤로 조립 상세 부위를 살펴보세요
                  </div>
                )}
              </div>

              {/* Horizontal Navigation Controls */}
              <div className="grid grid-cols-3 items-center gap-4 mt-4">
                <button
                  onClick={handlePrevStep}
                  className="flex items-center justify-center gap-2 px-5 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-2xl font-bold transition-all text-slate-300 hover:text-white"
                >
                  <span>◀</span>
                  <span>이전 단계</span>
                </button>

                <div className="text-center font-bold text-base text-slate-300">
                  {step} / 24
                </div>

                <button
                  onClick={handleNextStep}
                  className="flex items-center justify-center gap-2 px-5 py-4 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold rounded-2xl transition-all shadow-[0_4px_15px_rgba(255,207,0,0.3)]"
                >
                  <span>{step === 24 ? "조립 완료! 미션 시작" : "다음 단계"}</span>
                  <span>▶</span>
                </button>
              </div>

              {/* Floating Bottom Drawer Toggle */}
              <div className="mt-4">
                <button 
                  onClick={() => setDrawerOpen(!drawerOpen)}
                  className="w-full py-3 bg-slate-900/60 border border-slate-800 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-all font-semibold text-xs flex items-center justify-center gap-2"
                >
                  <span>{drawerOpen ? "🔽 전체 단계 목록 숨기기" : "🔼 전체 단계 목록 열기 (원하는 단계 이동)"}</span>
                </button>

                {/* Steps jump grid drawer */}
                {drawerOpen && (
                  <div className="mt-2 p-4 bg-slate-900 border border-slate-800 rounded-2xl transition-all max-h-[160px] overflow-y-auto">
                    <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-2">
                      {Array.from({ length: 24 }, (_, i) => i + 1).map((s) => (
                        <button
                          key={s}
                          onClick={() => { setStep(s); setDrawerOpen(false); resetZoom(); }}
                          className={`py-2 rounded-lg text-xs font-bold transition-all ${s === step ? 'bg-yellow-400 text-slate-950 font-extrabold ring-2 ring-yellow-300' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right side: Sidebar Helper Info */}
            <div className="w-full md:w-80 flex flex-col gap-4">
              
              {/* Visual mini-map or Checklist for building */}
              <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white mb-3 pb-2 border-b border-slate-800 flex items-center gap-2">
                    <span>💡 스마트 조립 도우미</span>
                  </h3>
                  
                  <div className="space-y-4 text-xs">
                    <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800/60">
                      <p className="font-semibold text-yellow-400 mb-1">🔍 핀/커넥터 부품 확인</p>
                      <p className="text-slate-400 leading-relaxed">
                        레고의 핀 구멍 개수를 정확히 세어보세요. 조립할 때 축 커넥터 길이가 헷갈린다면 화면 우측 상단의 확대 버튼(+)을 눌러 상세히 보실 수 있습니다.
                      </p>
                    </div>

                    <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800/60">
                      <p className="font-semibold text-cyan-400 mb-1">🤖 케이블 배선 체크</p>
                      <p className="text-slate-400 leading-relaxed">
                        모터와 센서 케이블이 회전하는 바퀴나 가동 부품에 엉키지 않도록 미리 선을 모아 정리하며 조립하는 것이 좋습니다.
                      </p>
                    </div>

                    <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800/60">
                      <p className="font-semibold text-purple-400 mb-1">⚡ 스마트허브 배터리</p>
                      <p className="text-slate-400 leading-relaxed">
                        조립을 하면서 허브의 전원 버튼을 손가락으로 누르기 쉬운 구조로 배치하였는지 최종적으로 확인하세요.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-800/80">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span>조립 완성도</span>
                    <span className="font-bold text-yellow-400">{Math.round((step / 24) * 100)}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className="bg-gradient-to-r from-yellow-500 to-yellow-400 h-full rounded-full transition-all duration-300"
                      style={{ width: `${(step / 24) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Jump straight to mission panel */}
              <div className="glass-panel rounded-2xl p-5 border border-slate-800">
                <h4 className="text-sm font-bold text-slate-300 mb-2">조립을 완료하셨나요?</h4>
                <p className="text-slate-400 text-[11px] leading-relaxed mb-3">
                  조립 도중에 먼저 미션 도안과 아이디어 제안 카드를 보고 업그레이드를 머릿속에 설계해볼 수도 있습니다.
                </p>
                <button 
                  onClick={() => setView("mission1")}
                  className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all"
                >
                  미션 1로 건너뛰기 ➔
                </button>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 3: MISSION 1 - DATA CHIP UPGRADE */}
        {view === "mission1" && (
          <div className="flex-1 flex flex-col gap-6">
            
            {/* Alert Banner / Requirements */}
            <div className="w-full bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-transparent p-5 rounded-2xl border border-yellow-500/30 flex items-start gap-4">
              <span className="text-3xl leading-none">💾</span>
              <div>
                <h3 className="text-lg font-bold text-yellow-400 mb-1">실전 미션 1 : 데이터칩을 회수하여 이송하십시오</h3>
                <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
                  데이터칩을 들어서 안전하게 옮겨야 해요. 어떻게 할 수 있을까요? 납작한 물체를 미끄러지지 않게 잘 움켜잡거나, 밑에서 포크 모양 리프트로 견고하게 떠받쳐 올릴 수 있도록 조립한 로봇에 새로운 기구장치(그리퍼 등)를 추가로 설치하여 업그레이드 해 봅시다.
                </p>
              </div>
            </div>

            {/* Content Body: Image + Brainstorming Notebook */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              
              {/* Left Side: Real Mission Image */}
              <div className="glass-panel rounded-3xl p-6 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"></span>
                      실제 미션 데이터칩 이미지
                    </span>
                    <span className="text-xs text-yellow-400/90 font-mono">public/missions/데이터칩.jpg</span>
                  </div>
                  <div className="relative rounded-2xl border border-slate-800 overflow-hidden bg-slate-900/60 aspect-[4/3] flex items-center justify-center">
                    <img 
                      src="/missions/데이터칩.jpg" 
                      alt="Mission Data Chip" 
                      className="max-w-full max-h-full object-contain rounded-xl"
                    />
                  </div>
                </div>

                <div className="mt-4 p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl">
                  <h4 className="text-xs font-bold text-slate-300 mb-1">💡 데이터칩 핵심 특징 분석</h4>
                  <ul className="text-[11px] text-slate-400 space-y-1.5 list-disc pl-4">
                    <li>무게는 다소 가벼우나, 미끄러지기 쉬운 부드러운 아크릴/플라스틱 재질로 구성됨.</li>
                    <li>바닥에 빈틈없이 붙어 있으므로, 측면을 움켜쥐는 기어나 밑으로 찔러 넣는 프레임 빔 설계가 필요함.</li>
                  </ul>
                </div>
              </div>

              {/* Right Side: Upgrade Design Workspace */}
              <div className="glass-panel rounded-3xl p-6 border border-slate-800 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <span>📐 업그레이드 아이디어 제안</span>
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">
                    아래의 설계 아이디어 중 하나를 선택하면 설계 노트에 자동으로 요약이 적용됩니다. 본인의 보강 아이디어를 마음껏 설계 노트에 기록하세요!
                  </p>

                  {/* Ideas selection cards */}
                  <div className="space-y-2 mb-6">
                    {mission1Ideas.map((idea) => (
                      <button
                        key={idea.id}
                        onClick={() => selectIdeaForNotes1(idea)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${selectedIdea1 === idea.id ? 'bg-yellow-400/10 border-yellow-400 shadow-[0_0_10px_rgba(255,207,0,0.15)]' : 'bg-slate-950/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/30'}`}
                      >
                        <span className="text-base mt-0.5">💡</span>
                        <div>
                          <h4 className={`text-xs font-bold ${selectedIdea1 === idea.id ? 'text-yellow-400' : 'text-slate-200'}`}>
                            {idea.title}
                          </h4>
                          <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                            {idea.desc}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Interactive Notepad */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 flex justify-between items-center">
                      <span>📝 나만의 로봇 업그레이드 설계 노트 (자동 저장됨)</span>
                      <span className="text-[10px] text-yellow-400 font-mono">LocalStorage Active</span>
                    </label>
                    <textarea
                      value={notes1}
                      onChange={(e) => handleSaveNotes1(e.target.value)}
                      placeholder="예) 기어를 조립해 로봇 모터와 연동한 그리퍼 팔을 설계하겠습니다. 데이터칩이 상하지 않도록 끝부분에 레고 고무 밴드를 연결해 마찰력을 높이겠습니다..."
                      className="w-full h-36 bg-slate-950 border border-slate-800/80 rounded-xl p-3.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-yellow-400 font-mono leading-relaxed"
                    ></textarea>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="flex gap-4 mt-6 pt-4 border-t border-slate-800/60">
                  <button
                    onClick={() => { setView("assembly"); }}
                    className="flex-1 py-3 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-bold transition-all text-center"
                  >
                    ◀ 조립도로 돌아가기
                  </button>
                  <button
                    onClick={() => setView("mission2")}
                    className="flex-1 py-3 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold rounded-xl text-xs transition-all shadow-[0_4px_12px_rgba(255,207,0,0.2)] text-center flex items-center justify-center gap-1.5"
                  >
                    <span>미션 2 확인하기</span>
                    <span>▶</span>
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: MISSION 2 - CLEAR THE OBSTACLE */}
        {view === "mission2" && (
          <div className="flex-1 flex flex-col gap-6">
            
            {/* Alert Banner / Requirements */}
            <div className="w-full bg-gradient-to-r from-red-500/20 via-rose-500/10 to-transparent p-5 rounded-2xl border border-rose-500/30 flex items-start gap-4">
              <span className="text-3xl leading-none">🚧</span>
              <div>
                <h3 className="text-lg font-bold text-rose-400 mb-1">실전 미션 2 : 길목의 무거운 장애물을 제거하십시오</h3>
                <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
                  이럴수가! 길목에 무거운 장애물이 가로막고 있어서 로봇이 더 이상 전진할 수 없네요. 어떻게 하면 장애물을 무사히 치우고 나아갈 수 있을까요? 장애물을 들어올리거나 옆으로 안전하게 회전시킬 수 있도록 강력한 파워 빔 구조나 리프트 모터 축을 강화한 로봇으로 한 번 더 업그레이드 해 봅시다.
                </p>
              </div>
            </div>

            {/* Content Body: Image + Brainstorming Notebook */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              
              {/* Left Side: Real Mission Image */}
              <div className="glass-panel rounded-3xl p-6 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-ping"></span>
                      실제 미션 장애물 이미지
                    </span>
                    <span className="text-xs text-rose-400/90 font-mono">public/missions/장애물.jpg</span>
                  </div>
                  <div className="relative rounded-2xl border border-slate-800 overflow-hidden bg-slate-900/60 aspect-[4/3] flex items-center justify-center">
                    <img 
                      src="/missions/장애물.jpg" 
                      alt="Mission Obstacle" 
                      className="max-w-full max-h-full object-contain rounded-xl"
                    />
                  </div>
                </div>

                <div className="mt-4 p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl">
                  <h4 className="text-xs font-bold text-slate-300 mb-1">💡 장애물 핵심 특징 분석</h4>
                  <ul className="text-[11px] text-slate-400 space-y-1.5 list-disc pl-4">
                    <li>레고 블록 덩어리로 이루어져 무게감이 있고, 로봇의 센서가 장애물을 정확히 감지해야 함.</li>
                    <li>센서가 정면에 장착되어 있다면, 충돌 전에 멈추고 리프팅 암을 아래로 뻗어 천천히 밀어올려 처리해야 모터 과부하를 막을 수 있음.</li>
                  </ul>
                </div>
              </div>

              {/* Right Side: Upgrade Design Workspace */}
              <div className="glass-panel rounded-3xl p-6 border border-slate-800 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <span>📐 업그레이드 아이디어 제안</span>
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">
                    아래의 설계 아이디어 중 하나를 선택하면 설계 노트에 자동으로 요약이 적용됩니다. 본인의 보강 아이디어를 마음껏 설계 노트에 기록하세요!
                  </p>

                  {/* Ideas selection cards */}
                  <div className="space-y-2 mb-6">
                    {mission2Ideas.map((idea) => (
                      <button
                        key={idea.id}
                        onClick={() => selectIdeaForNotes2(idea)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${selectedIdea2 === idea.id ? 'bg-rose-400/10 border-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.15)]' : 'bg-slate-950/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/30'}`}
                      >
                        <span className="text-base mt-0.5">💡</span>
                        <div>
                          <h4 className={`text-xs font-bold ${selectedIdea2 === idea.id ? 'text-rose-400' : 'text-slate-200'}`}>
                            {idea.title}
                          </h4>
                          <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                            {idea.desc}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Interactive Notepad */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 flex justify-between items-center">
                      <span>📝 장애물 제거 로봇 설계 노트 (자동 저장됨)</span>
                      <span className="text-[10px] text-rose-400 font-mono">LocalStorage Active</span>
                    </label>
                    <textarea
                      value={notes2}
                      onChange={(e) => handleSaveNotes2(e.target.value)}
                      placeholder="예) 초음파 센서로 장애물과의 거리를 확인한 뒤 5cm 앞에서 멈춥니다. 그 뒤 기어가 장착된 로봇 전면의 대형 불도저 밀판을 이용하여 경로 우측으로 부드럽게 밀어서 밀쳐내겠습니다..."
                      className="w-full h-36 bg-slate-950 border border-slate-800/80 rounded-xl p-3.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-rose-400 font-mono leading-relaxed"
                    ></textarea>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="flex gap-4 mt-6 pt-4 border-t border-slate-800/60">
                  <button
                    onClick={() => { setView("mission1"); }}
                    className="flex-1 py-3 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-bold transition-all text-center"
                  >
                    ◀ 미션 1로 돌아가기
                  </button>
                  <button
                    onClick={() => setView("certificate")}
                    disabled={!notes1 || !notes2}
                    className="flex-1 py-3 bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950 font-extrabold rounded-xl text-xs transition-all shadow-[0_4px_15px_rgba(255,207,0,0.3)] disabled:opacity-40 disabled:cursor-not-allowed text-center flex items-center justify-center gap-1.5"
                  >
                    <span>🏅 최종 미션 완수! 수료증 받기</span>
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* VIEW 5: CERTIFICATE CELEBRATION VIEW */}
        {view === "certificate" && (
          <div className="flex-1 flex flex-col justify-center items-center py-4 print:p-0">
            
            {/* Interactive Inputs for personalization (Hidden in Print) */}
            <div className="w-full max-w-2xl bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl mb-6 print:hidden">
              <h3 className="text-sm font-bold text-white mb-3">🎓 수료증 발급을 위한 이름을 입력하세요</h3>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => handleSaveName(e.target.value)}
                  placeholder="예: 홍길동"
                  className="flex-1 bg-slate-950 border border-slate-800 focus:border-yellow-400/80 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
                <button
                  onClick={handlePrint}
                  className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2"
                >
                  🖨️ 수료증 인쇄 / PDF로 저장
                </button>
              </div>
              <p className="text-[10px] text-slate-400 mt-2">
                이름을 수정하면 아래 수료증에 자동으로 실시간 반영됩니다.
              </p>
            </div>

            {/* Printable Certificate Document */}
            <div className="w-full max-w-2xl bg-slate-950 border-8 border-yellow-400 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-[0_0_50px_rgba(255,207,0,0.2)] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-950/20 via-slate-950 to-slate-950 print:border-slate-800 print:shadow-none">
              
              {/* Decorative Corner Ornaments */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-yellow-400/40"></div>
              <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-yellow-400/40"></div>
              <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-yellow-400/40"></div>
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-yellow-400/40"></div>
              
              {/* Emblem / Seal */}
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center font-bold text-slate-950 text-3xl mb-6 shadow-[0_0_30px_rgba(255,207,0,0.5)] border-4 border-white/20">
                🏅
              </div>

              <span className="text-xs font-bold tracking-widest text-yellow-400/80 uppercase block mb-2">
                LE-GO ROBOT EDUCATION
              </span>
              
              <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide border-b-2 border-yellow-400/20 pb-4 max-w-md mx-auto mb-8">
                로봇 공학 마스터 수료증
              </h1>

              <div className="space-y-6 max-w-lg mx-auto">
                <div className="space-y-1">
                  <span className="text-slate-400 text-xs">수료자 이름</span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white underline decoration-yellow-400 underline-offset-8">
                    {studentName || "레고 마스터"}
                  </h3>
                </div>

                <p className="text-slate-300 text-xs md:text-sm leading-relaxed pt-2">
                  위 학생은 **레고 스파이크 프라임 로봇(SPIKE Prime Robot)**을 정밀하게 조립(총 24단계)하고, 주행 장애 극복을 위한 하드웨어 개량설계 프로젝트 **[미션 1: 데이터칩 회수]** 및 **[미션 2: 장애물 치우기]**를 우수하게 분석 및 완수하였으므로 이 증서를 수여합니다.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-8 text-left text-xs border-t border-slate-800/80">
                  <div>
                    <p className="text-slate-400 text-[10px]">인증 등급</p>
                    <p className="font-bold text-yellow-400">SPIKE PRIME MASTER</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400 text-[10px]">인증 일자</p>
                    <p className="font-mono text-slate-300">2026년 5월 21일</p>
                  </div>
                </div>
              </div>

              {/* Gold Ribbon Effect */}
              <div className="absolute bottom-8 right-8 opacity-10 font-bold text-5xl uppercase tracking-tighter text-yellow-400 leading-none select-none">
                VERIFIED
              </div>
            </div>

            <div className="mt-8 flex gap-4 print:hidden">
              <button
                onClick={() => { setView("home"); setStep(1); }}
                className="px-6 py-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-bold transition-all"
              >
                🏠 처음으로 돌아가기
              </button>
              <button
                onClick={() => { setView("assembly"); setStep(1); }}
                className="px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-[0_4px_12px_rgba(255,207,0,0.2)]"
              >
                🔄 레고 다시 조립하기
              </button>
            </div>

          </div>
        )}

      </main>

      {/* Dynamic Footer */}
      <footer className="py-6 border-t border-slate-800/80 bg-slate-950/40 text-center text-xs text-slate-500 mt-auto">
        <p>© 2026 레고 스파이크 프라임 로봇 교육 프로그램. All rights reserved.</p>
        <p className="text-[10px] text-slate-600 mt-1">태블릿 전용 고해상도 반응형 레이아웃 탑재</p>
      </footer>

    </div>
  );
}
