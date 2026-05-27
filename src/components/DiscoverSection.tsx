import { BookOpen, Home, ArrowRight, ChevronRight, School } from "lucide-react";

interface DiscoverProps {
  lang: "ko" | "en";
  onNavigate: (tab: string) => void;
}

export default function DiscoverSection({ lang, onNavigate }: DiscoverProps) {
  return (
    <section className="py-16 bg-white" id="discover-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Blue underline */}
        <div className="mb-10 text-left">
          <h2 className="text-3xl font-sans font-bold text-brand-on-surface tracking-tight" id="discover-heading">
            Discover Your Campus
          </h2>
          <div className="w-16 h-1 bg-brand-primary mt-3 rounded-full" />
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Student Organizations & Clubs (Large card took 2 out of 3 cols) */}
          <div className="lg:col-span-2 flex flex-col h-full bg-white border border-brand-outline-variant/40 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md hover:border-brand-primary/30" id="card-clubs">
            {/* Image section with student organization tag */}
            <div className="relative h-[250px] sm:h-[300px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80"
                alt="Student Organizations & Clubs"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded bg-brand-primary-light/95 border border-brand-primary/15 text-xs font-semibold text-brand-primary-dark">
                {lang === "ko" ? "학생 단체" : "Student Groups"}
              </span>
            </div>

            {/* Content section */}
            <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-sans font-bold text-brand-on-surface mb-3">
                  Student Organizations & Clubs
                </h3>
                <p className="text-sm text-brand-on-surface-variant leading-relaxed font-sans mb-6">
                  {lang === "ko"
                    ? "60여 개의 다양한 동아리와 학회에서 여러분의 열정을 펼치세요. 학술, 문화, 봉사, 체육 등 관심사에 맞는 그룹을 찾아 리더십을 기르고 평생의 친구를 만날 수 있습니다."
                    : "Unleash your passion in over 60 student organizations and academic clubs. Find groups matching your academic, cultural, community volunteer, or athletic interests to build leadership skills and lifelong friendships."}
                </p>
              </div>

              <div>
                <button
                  onClick={() => onNavigate("clubs")}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-primary-container transition-all group cursor-pointer"
                  id="btn-goto-clubs"
                >
                  <span>{lang === "ko" ? "동아리 목록 보기" : "View Club Directory"}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Stacked items (Central Library & Residence Halls) */}
          <div className="flex flex-col gap-6 lg:col-span-1">
            
            {/* Box 1: Central Library */}
            <div className="flex-1 bg-white border border-brand-outline-variant/40 rounded-lg p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-brand-primary/30 relative overflow-hidden" id="card-library">
              {/* Optional background abstract icon watermark */}
              <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-3 translate-y-3">
                <BookOpen className="w-44 h-44 text-brand-primary" />
              </div>

              <div>
                {/* Book Icon Button inside small surface-container block */}
                <div className="w-10 h-10 rounded bg-[#ebeef1] flex items-center justify-center text-brand-primary mb-4" id="lib-icon">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-sans font-bold text-brand-on-surface mb-2">
                  Central Library
                </h3>
                <p className="text-xs sm:text-sm text-brand-on-surface-variant leading-relaxed mb-4">
                  {lang === "ko"
                    ? "200만 권 이상의 장서와 최첨단 열람실을 갖춘 학문의 중심. 24시간 운영되는 스터디 라운지 제공."
                    : "The center of scholarship equipped with over 2 million collections and state-of-the-art reading spaces. Enjoy study lounges open 24/7."}
                </p>
              </div>

              <div>
                <button
                  onClick={() => onNavigate("library")}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-primary hover:text-brand-primary-container transition-all group cursor-pointer"
                  id="btn-goto-lib"
                >
                  <span>{lang === "ko" ? "이용 안내" : "Library Guide"}</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            {/* Box 2: Residence Halls */}
            <div className="flex-1 bg-white border border-brand-outline-variant/40 rounded-lg p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-brand-primary/30 relative overflow-hidden" id="card-housing">
              {/* Abstract background watermark */}
              <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-3 translate-y-3">
                <Home className="w-44 h-44 text-brand-primary" />
              </div>

              <div>
                {/* Home/Residence Icon inside small grey box */}
                <div className="w-10 h-10 rounded bg-[#ebeef1] flex items-center justify-center text-brand-primary mb-4" id="dorm-icon">
                  <Home className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-sans font-bold text-brand-on-surface mb-2">
                  Residence Halls
                </h3>
                <p className="text-xs sm:text-sm text-brand-on-surface-variant leading-relaxed mb-4">
                  {lang === "ko"
                    ? "안전하고 편안한 주거 환경. 피트니스 센터, 세탁실, 휴게실 등 다양한 편의시설 완비."
                    : "Safe and cozy residential environment. Equipped with in-dormitory fitness center, laundromat, lounge, and premium resources."}
                </p>
              </div>

              <div>
                <button
                  onClick={() => onNavigate("housing")}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-primary hover:text-brand-primary-container transition-all group cursor-pointer"
                  id="btn-goto-dorm"
                >
                  <span>{lang === "ko" ? "기숙사 신청" : "Apply to Housing"}</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
