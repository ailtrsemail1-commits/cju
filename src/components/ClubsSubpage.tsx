import { useState, FormEvent } from "react";
import { Search, MapPin, User, Users, CheckCircle, ArrowLeft, Filter, Send } from "lucide-react";
import { Club } from "../types";
import { CLUBS_DATA } from "../data";

interface ClubsSubpageProps {
  lang: "ko" | "en";
  onBack: () => void;
}

export default function ClubsSubpage({ lang, onBack }: ClubsSubpageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedClub, setSelectedClub] = useState<Club | null>(CLUBS_DATA[0]);
  
  // Registration Form State
  const [applicantName, setApplicantName] = useState("");
  const [applicantMajor, setApplicantMajor] = useState("");
  const [applicantId, setApplicantId] = useState("");
  const [motivation, setMotivation] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const categories = [
    { id: "All", label: lang === "ko" ? "전체" : "All" },
    { id: "Academic", label: lang === "ko" ? "학술/IT" : "Academic" },
    { id: "Sports", label: lang === "ko" ? "체육/스포츠" : "Sports" },
    { id: "Volunteer", label: lang === "ko" ? "재능/사회봉사" : "Volunteer" },
    { id: "Arts", label: lang === "ko" ? "예술/전시" : "Arts" },
  ];

  const filteredClubs = CLUBS_DATA.filter((club) => {
    const matchesSearch = club.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          club.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          club.details.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "All" || club.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantMajor || !applicantId) return;
    
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setApplicantName("");
      setApplicantMajor("");
      setApplicantId("");
      setMotivation("");
    }, 4000);
  };

  const handleSelectClub = (club: Club) => {
    setSelectedClub(club);
    setIsSubmitted(false);
  };

  return (
    <div className="py-10 bg-brand-surface font-sans" id="clubs-subpage">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-primary-container mb-6 cursor-pointer"
          id="clubs-back-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === "ko" ? "메인 화면으로 돌아가기" : "Back to Home"}</span>
        </button>

        {/* Top title area */}
        <div className="bg-white border border-brand-outline-variant/30 rounded-lg p-6 md:p-8 mb-8" id="clubs-header-panel">
          <h1 className="text-3xl font-sans font-bold text-brand-on-surface">
            {lang === "ko" ? "청주대학교 중앙동아리 정보망" : "Cheongju University Club Directory"}
          </h1>
          <p className="text-sm text-brand-on-surface-variant mt-2 max-w-2xl leading-relaxed">
            {lang === "ko"
              ? "학술 연구, 체육 문화 예술 활동, 다양한 자원 봉사에 이르기까지 60개가 넘는 동아리가 열려있습니다. 다양한 경험을 통해 대학생활의 로망을 시현해 보세요!"
              : "Discover real hobbies and high-impact peer groups in academics, sports, community support, and film arts. Join and connect with other students."}
          </p>
        </div>

        {/* Two pane structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Explorer Filter & Club Grid (7 out of 12 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6" id="clubs-left-block">
            
            {/* Search and Filter */}
            <div className="bg-white border border-brand-outline-variant/30 rounded-lg p-6 flex flex-col gap-4">
              <div className="relative">
                <Search className="absolute left-3.5 top-3.5 w-5 h-5 text-brand-outline" />
                <input
                  type="text"
                  placeholder={lang === "ko" ? "어떤 성격의 동아리를 찾고 계신가요?" : "Search by club name or topic..."}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-brand-surface border border-brand-outline-variant/60 rounded-md focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm outline-none transition-colors"
                />
              </div>

              {/* Category list */}
              <div>
                <span className="text-xs font-bold text-brand-on-surface-variant flex items-center gap-1.5 mb-2">
                  <Filter className="w-3.5 h-3.5" />
                  {lang === "ko" ? "카테고리 필터" : "Filter by Discipline"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3.5 py-1.5 rounded text-xs font-semibold cursor-pointer transition-all ${
                        selectedCategory === cat.id
                          ? "bg-brand-primary text-white"
                          : "bg-brand-surface border border-brand-outline-variant/40 text-brand-on-surface-variant hover:border-brand-outline"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Club Grid List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="clubs-grid">
              {filteredClubs.length > 0 ? (
                filteredClubs.map((club) => (
                  <div
                    key={club.id}
                    onClick={() => handleSelectClub(club)}
                    className={`bg-white border rounded-lg overflow-hidden transition-all duration-300 hover:shadow-sm cursor-pointer ${
                      selectedClub?.id === club.id
                        ? "border-brand-primary ring-1 ring-brand-primary"
                        : "border-brand-outline-variant/30"
                    }`}
                    id={`club-card-${club.id}`}
                  >
                    <div className="h-32 relative">
                      <img
                        src={club.image}
                        alt={club.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur bg-black/60 text-white">
                        {club.koreanCategory}
                      </span>
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-brand-on-surface text-base group-hover:text-brand-primary leading-tight">
                        {club.name}
                      </h4>
                      <p className="text-xs text-brand-on-surface-variant mt-1.5 line-clamp-2 leading-relaxed">
                        {club.description}
                      </p>
                      
                      <div className="flex justify-between items-center mt-4 pt-3 border-t border-brand-surface text-[10px] font-medium text-brand-on-surface-variant/85">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-brand-primary" />
                          {club.room}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3 text-brand-primary" />
                          {club.memberCount}명 활동 중
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center py-12 bg-white border border-brand-outline-variant/30 rounded-lg">
                  <p className="text-sm text-brand-on-surface-variant">
                    {lang === "ko" ? "검색 조건에 맞는 동아리가 없습니다." : "No clubs meet your search conditions."}
                  </p>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Club Detailed Panel & Application Portal (5 out of 12 cols) */}
          <div className="lg:col-span-5" id="clubs-right-block">
            {selectedClub ? (
              <div className="bg-white border border-brand-outline-variant/30 rounded-lg overflow-hidden sticky top-24" id="club-details-panel">
                {/* Hero Head Image */}
                <div className="h-44 relative bg-slate-900">
                  <img
                    src={selectedClub.image}
                    alt={selectedClub.name}
                    className="w-full h-full object-cover opacity-85"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="text-[10px] uppercase font-bold text-brand-primary-light bg-brand-primary/60 px-2 py-0.5 rounded">
                      {selectedClub.category}
                    </span>
                    <h3 className="text-xl font-bold font-sans mt-1">
                      {selectedClub.name}
                    </h3>
                  </div>
                </div>

                {/* Details list */}
                <div className="p-6 border-b border-brand-outline-variant/20">
                  <h4 className="text-sm font-bold text-brand-on-surface mb-2">동아리 소개 (Outline)</h4>
                  <p className="text-xs sm:text-sm text-brand-on-surface-variant leading-relaxed font-sans mb-4">
                    {selectedClub.details}
                  </p>

                  <div className="grid grid-cols-2 gap-4 text-xs font-medium text-brand-on-surface-variant">
                    <div className="flex items-center gap-2 bg-brand-surface p-2.5 rounded">
                      <User className="w-3.5 h-3.5 text-brand-primary" />
                      <div>
                        <p className="text-[10px] text-brand-on-surface-variant/60">동아리 회장</p>
                        <p className="font-semibold text-brand-on-surface text-[11px]">{selectedClub.leader}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 bg-brand-surface p-2.5 rounded">
                      <MapPin className="w-3.5 h-3.5 text-brand-primary" />
                      <div>
                        <p className="text-[10px] text-brand-on-surface-variant/60">동아리 방</p>
                        <p className="font-semibold text-brand-on-surface text-[11px]">{selectedClub.room}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Signup Form */}
                <div className="p-6 bg-brand-surface/30">
                  <h4 className="text-sm font-bold text-brand-on-surface mb-3 flex items-center gap-1.5">
                    <Send className="w-4 h-4 text-brand-primary" />
                    {lang === "ko" ? "가입 문의 및 지원 예약" : "Register / Inquiry Reservation"}
                  </h4>

                  {isSubmitted ? (
                    <div className="p-5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-md text-center">
                      <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                      <p className="text-xs font-bold font-sans">
                        {lang === "ko" ? "지원서 제출 완료!" : "Form submitted successfully!"}
                      </p>
                      <p className="text-[10px] text-emerald-700 mt-1">
                        {lang === "ko" 
                          ? "동아리 임원진이 검토 후 학생연락처로 개별 연락(SMS) 드릴 예정입니다." 
                          : "The club leaders will review your request and get back shortly."}
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleApply} className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-brand-on-surface-variant/80 font-bold mb-1">이름</label>
                          <input
                            type="text"
                            required
                            placeholder="홍길동"
                            value={applicantName}
                            onChange={(e) => setApplicantName(e.target.value)}
                            className="w-full px-2.5 py-2 bg-white border border-brand-outline-variant/60 rounded text-xs outline-none focus:border-brand-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-brand-on-surface-variant/80 font-bold mb-1">학과</label>
                          <input
                            type="text"
                            required
                            placeholder="컴퓨터공학과"
                            value={applicantMajor}
                            onChange={(e) => setApplicantMajor(e.target.value)}
                            className="w-full px-2.5 py-2 bg-white border border-brand-outline-variant/60 rounded text-xs outline-none focus:border-brand-primary"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] text-brand-on-surface-variant/80 font-bold mb-1">학번 (Student ID)</label>
                        <input
                          type="text"
                          required
                          placeholder="202611002"
                          value={applicantId}
                          onChange={(e) => setApplicantId(e.target.value)}
                          className="w-full px-2.5 py-2 bg-white border border-brand-outline-variant/60 rounded text-xs outline-none focus:border-brand-primary"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] text-brand-on-surface-variant/80 font-bold mb-1">간단한 자기소개 및 지원동기</label>
                        <textarea
                          placeholder="동아리에 참여하고 싶은 열정을 간단히 적어주세요."
                          value={motivation}
                          onChange={(e) => setMotivation(e.target.value)}
                          rows={2}
                          className="w-full px-2.5 py-2 bg-white border border-brand-outline-variant/60 rounded text-xs outline-none focus:border-brand-primary resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-[#003e6f] hover:bg-brand-primary-container text-white text-xs font-semibold rounded transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <span>{lang === "ko" ? "온라인 지원서 제출하기" : "Submit Student Request"}</span>
                      </button>
                    </form>
                  )}
                </div>

              </div>
            ) : (
              <div className="bg-white border border-brand-outline-variant/30 rounded-lg p-12 text-center text-brand-on-surface-variant">
                <Users className="w-12 h-12 mx-auto text-brand-outline mb-3" />
                <p className="text-sm font-semibold">{lang === "ko" ? "동아리를 선택해 주세요." : "Select a club to view specifics."}</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
