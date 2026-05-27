import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import DiscoverSection from "./components/DiscoverSection";
import EventsSection from "./components/EventsSection";
import ClubsSubpage from "./components/ClubsSubpage";
import LibrarySubpage from "./components/LibrarySubpage";
import HousingSubpage from "./components/HousingSubpage";
import CalendarSubpage from "./components/CalendarSubpage";
import Footer from "./components/Footer";
import { UniversityEvent } from "./types";
import { EVENTS_DATA } from "./data";
import { Info, Mail, Phone, MapPin, Award, CheckCircle2 } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("campus-life");
  const [lang, setLang] = useState<"ko" | "en">("ko");
  
  // Custom states for events database
  const [events, setEvents] = useState<UniversityEvent[]>(EVENTS_DATA);
  const [selectedBannerEvent, setSelectedBannerEvent] = useState<UniversityEvent | null>(null);

  const handleAddCustomEvent = (newEvent: UniversityEvent) => {
    setEvents(prev => [...prev, newEvent]);
  };

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Helper renderer for simple placeholder tabs with high-quality design so they are not empty
  const renderSimpleInfoPage = (id: string) => {
    switch (id) {
      case "home":
        return (
          <div className="py-16 max-w-4xl mx-auto px-4 text-center font-sans">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-brand-primary-light/25 px-3 py-1.5 rounded-full">
              University Hub
            </span>
            <h1 className="text-3xl font-extrabold mt-4 text-brand-on-surface">
              {lang === "ko" ? "청주대학교 포털 정보광장에 오신 것을 환영합니다." : "Welcome to Cheongju University Main Hub"}
            </h1>
            <p className="text-sm text-brand-on-surface-variant mt-4 leading-relaxed max-w-xl mx-auto">
              {lang === "ko"
                ? "청주대학교 공식 앱 라이브 데모입니다. 대학생활, 도서관, 기숙사에 대한 모든 정보와 스마트 시스템을 제공합니다. 상단의 '대학생활' 탭을 선택하여 원래 화면을 탐색해 보세요!"
                : "This is the active portal mock for CJU. Explore campus life, find central services, borrow desks, or estimate dorm costs."}
            </p>
            <button
              onClick={() => handleNavigate("campus-life")}
              className="mt-8 px-6 py-3 bg-[#003e6f] hover:bg-brand-primary-container text-white text-sm font-semibold rounded cursor-pointer transition-all"
            >
              {lang === "ko" ? "대학생활 둘러보기 (Campus Life)" : "Go to Campus Life"}
            </button>
          </div>
        );
      case "academics":
        return (
          <div className="py-16 max-w-4xl mx-auto px-4 font-sans">
            <h1 className="text-2xl sm:text-3xl font-bold text-center text-brand-on-surface mb-8">
              {lang === "ko" ? "학사 일독 및 수강 체계" : "Academics & Study Pathways"}
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-brand-outline-variant/30 p-6 rounded-lg">
                <h3 className="font-bold text-brand-primary text-base flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  {lang === "ko" ? "학부 교과 및 융합 전공" : "Undergraduate Curriculum"}
                </h3>
                <p className="text-xs sm:text-sm text-brand-on-surface-variant mt-3 leading-relaxed">
                  청주대학교는 실용학문 중심의 교육 혁신을 바탕으로 공학, 비즈니스, 보건의료, 예술디자인 분야 등 현장맞춤 학과를 다수 신설하여 복수전공을 적극 권장하고 있습니다.
                </p>
              </div>
              <div className="bg-white border border-brand-outline-variant/30 p-6 rounded-lg">
                <h3 className="font-bold text-brand-primary text-base flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  {lang === "ko" ? "학점 교류 및 졸업 인증" : "Credits Exchanging & Graduation Rule"}
                </h3>
                <p className="text-xs sm:text-sm text-brand-on-surface-variant mt-3 leading-relaxed">
                  충북 지역 연합 대학 간 학점 상호교류, 청주대 특수의 특허창업 인증, 실무 영어 패스포트 제도를 통해 튼튼한 취업 준비를 전폭 수호합니다.
                </p>
              </div>
            </div>
          </div>
        );
      case "admissions":
        return (
          <div className="py-16 max-w-4xl mx-auto px-4 font-sans">
            <h1 className="text-2xl sm:text-3xl font-bold text-center text-brand-on-surface mb-8">
              {lang === "ko" ? "신·편입생 입학 전형 정보" : "University Admissions & Enrollment"}
            </h1>
            <div className="bg-white border border-brand-outline-variant/30 p-6 md:p-8 rounded-lg text-center">
              <span className="text-xs font-bold text-brand-primary bg-brand-surface border border-brand-outline-variant/50 px-3 py-1 rounded">
                2026 Academic Year
              </span>
              <h3 className="text-xl font-bold text-brand-on-surface mt-4">
                {lang === "ko" ? "청주의 미래와 동행할 수시 및 정시 모집 안내" : "Admissions Guide for Undergrads"}
              </h3>
              <p className="text-sm text-brand-on-surface-variant mt-3 leading-relaxed max-w-xl mx-auto">
                글로벌 역량과 창의지성을 키우고 꿈을 실현해 갈 전국의 우수 인재들의 원서 지원 포털을 오픈합니다. 자세한 요강은 청주대 입학처 홈페이지를 참고하세요.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-6">
                <button onClick={() => alert("입학 요강 다운로드 시뮬레이션")} className="px-4 py-2 border border-brand-primary text-brand-primary hover:bg-brand-surface rounded text-xs font-semibold">
                  {lang === "ko" ? "모집 요강 PDF" : "Admissions PDF"}
                </button>
                <button onClick={() => handleNavigate("campus-life")} className="px-4 py-2 bg-brand-primary hover:bg-brand-primary-container text-white rounded text-xs font-semibold">
                  {lang === "ko" ? "대학생활 보러가기" : "Explore Campus Life"}
                </button>
              </div>
            </div>
          </div>
        );
      case "contact":
        return (
          <div className="py-16 max-w-4xl mx-auto px-4 font-sans">
            <h1 className="text-2xl sm:text-3xl font-bold text-center text-brand-on-surface mb-8">
              {lang === "ko" ? "대학 행정부서 및 학과 전화번호" : "Contact & Directory"}
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-brand-outline-variant/30 p-5 rounded-lg text-center">
                <Phone className="w-8 h-8 text-brand-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm text-brand-on-surface">{lang === "ko" ? "대표 행정안내" : "Main Office"}</h3>
                <p className="text-xs text-brand-on-surface-variant mt-2">TEL : (043) 229-8114</p>
                <p className="text-[10px] text-brand-on-surface-variant/70 mt-1">FAX : (043) 229-8115</p>
              </div>
              <div className="bg-white border border-brand-outline-variant/30 p-5 rounded-lg text-center">
                <Mail className="w-8 h-8 text-brand-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm text-brand-on-surface">{lang === "ko" ? "입학상담 콜" : "Admissions Office"}</h3>
                <p className="text-xs text-brand-on-surface-variant mt-2">TEL : (043) 229-8030</p>
                <p className="text-[10px] text-brand-on-surface-variant/70 mt-1">입시 관련 1:1 유선 상담 지원</p>
              </div>
              <div className="bg-white border border-brand-outline-variant/30 p-5 rounded-lg text-center">
                <MapPin className="w-8 h-8 text-brand-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm text-brand-on-surface">{lang === "ko" ? "오시는 길" : "Location"}</h3>
                <p className="text-xs text-brand-on-surface-variant mt-2">우편번호: 28503</p>
                <p className="text-[10px] text-brand-on-surface-variant/70 mt-1">충청북도 청주시 청원구 대성로 298</p>
              </div>
            </div>
          </div>
        );
      case "privacy":
        return (
          <div className="py-16 max-w-3xl mx-auto px-4 font-sans text-sm text-brand-on-surface-variant space-y-4">
            <h1 className="text-2xl font-bold text-brand-on-surface mb-6">{lang === "ko" ? "개인정보 처리방침" : "Privacy Policy"}</h1>
            <p>청주대학교는 개인정보 보호법 제30조에 따라 정보주체의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 하기 위하여 다음과 같이 개인정보 처리지침을 수립·공개합니다.</p>
            <p className="font-semibold text-brand-on-surface">제1조 (개인정보의 처리 목적)</p>
            <p>청주대학교는 수집한 학사 데이터 및 서비스 예약 자료를 개인 식별, 학습 행정 처리 및 도서관 퇴실 제어 확인 목적으로만 건전하게 처리합니다.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface flex flex-col justify-between font-sans">
      
      {/* Top sticky bar */}
      <Header
        activeTab={activeTab === "clubs" || activeTab === "library" || activeTab === "housing" || activeTab === "calendar" ? "campus-life" : activeTab}
        setActiveTab={handleNavigate}
        lang={lang}
        setLang={setLang}
      />

      {/* Main Container Content */}
      <main className="flex-grow">
        
        {/* Core Screen Navigator */}
        {activeTab === "campus-life" && (
          <div className="fade-in animate-fade-in-down">
            {/* Elegant Hero Slider */}
            <Hero lang={lang} onExploreClubs={() => handleNavigate("clubs")} />

            {/* Discover Section (Middle Cards) */}
            <DiscoverSection lang={lang} onNavigate={handleNavigate} />

            {/* Upcoming Campus Events Row */}
            <EventsSection
              lang={lang}
              events={events}
              onNavigateToCalendar={() => handleNavigate("calendar")}
              onSelectEvent={(evt) => {
                setSelectedBannerEvent(evt);
              }}
            />
          </div>
        )}

        {/* Extended Interactive Subpages */}
        {activeTab === "clubs" && (
          <ClubsSubpage lang={lang} onBack={() => handleNavigate("campus-life")} />
        )}

        {activeTab === "library" && (
          <LibrarySubpage lang={lang} onBack={() => handleNavigate("campus-life")} />
        )}

        {activeTab === "housing" && (
          <HousingSubpage lang={lang} onBack={() => handleNavigate("campus-life")} />
        )}

        {activeTab === "calendar" && (
          <CalendarSubpage
            lang={lang}
            events={events}
            onBack={() => handleNavigate("campus-life")}
            onAddCustomEvent={handleAddCustomEvent}
          />
        )}

        {/* Other menu content */}
        {["home", "academics", "admissions", "contact", "privacy"].includes(activeTab) && (
          <div className="bg-white py-12 border-b border-brand-outline-variant/20">
            {renderSimpleInfoPage(activeTab)}
          </div>
        )}

      </main>

      {/* Event Details Overlay Sheet/Modal */}
      {selectedBannerEvent && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border rounded-lg max-w-md w-full overflow-hidden shadow-xl" id="modal-banner-event">
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold text-brand-primary bg-brand-primary-light/30 px-2 py-0.5 rounded">
                  {selectedBannerEvent.category}
                </span>
                <span className="text-xs font-mono font-bold text-brand-on-surface-variant">
                  {selectedBannerEvent.date}
                </span>
              </div>

              <h3 className="text-lg font-bold text-brand-on-surface">
                {lang === "ko" ? selectedBannerEvent.koreanTitle : selectedBannerEvent.title}
              </h3>
              
              <p className="text-xs sm:text-sm text-brand-on-surface-variant leading-relaxed mt-3">
                {selectedBannerEvent.description}
              </p>

              <div className="bg-brand-surface p-3 rounded mt-4 text-xs text-brand-on-surface-variant font-medium space-y-1.5">
                <p>📍 <strong>위소:</strong> {selectedBannerEvent.location}</p>
                <p>⏰ <strong>시간:</strong> {selectedBannerEvent.time}</p>
              </div>
            </div>

            <div className="bg-brand-surface/70 px-6 py-4 flex justify-end gap-2.5">
              <button
                onClick={() => setSelectedBannerEvent(null)}
                className="px-4 py-2 border border-brand-outline-variant/60 rounded text-xs font-semibold hover:bg-white"
              >
                닫기
              </button>
              <button
                onClick={() => {
                  alert(lang === "ko" ? "알람 예약이 설정되었습니다!" : "RSVP recorded successfully!");
                  setSelectedBannerEvent(null);
                }}
                className="px-4 py-2 bg-brand-primary text-white rounded text-xs font-semibold hover:bg-brand-primary-container"
              >
                {lang === "ko" ? "세션 참가 등록" : "Reserve spot (RSVP)"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Campus footer bar */}
      <Footer lang={lang} onTabChange={handleNavigate} />

    </div>
  );
}
