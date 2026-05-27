import { useState, FormEvent } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, PlusCircle, Bookmark, CheckCircle, ArrowLeft, Clock, MapPin } from "lucide-react";
import { UniversityEvent } from "../types";
import { EVENTS_DATA } from "../data";

interface CalendarSubpageProps {
  lang: "ko" | "en";
  events: UniversityEvent[];
  onBack: () => void;
  onAddCustomEvent: (evt: UniversityEvent) => void;
}

export default function CalendarSubpage({ lang, events, onBack, onAddCustomEvent }: CalendarSubpageProps) {
  const [currentMonth, setCurrentMonth] = useState<"MAY" | "JUN">("MAY");
  const [selectedDay, setSelectedDay] = useState<string | null>("15"); // default select the festival day
  
  // Custom personal planning state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDay, setNewDay] = useState("25");
  const [newDesc, setNewDesc] = useState("");
  const [newTime, setNewTime] = useState("14:00");
  const [newLoc, setNewLoc] = useState("");

  const [rsvpList, setRsvpList] = useState<string[]>([]); // Array of event IDs user RSVP'd to

  // May 2026: Friday start, has 31 days
  // June 2026: Monday start, has 30 days
  const calendarConfig = {
    MAY: {
      name: "May 2026",
      startOffset: 5, // Fri start (Sun=0, Mon=1, Tue=2, Wed=3, Thu=4, Fri=5, Sat=6)
      totalDays: 31,
    },
    JUN: {
      name: "June 2026",
      startOffset: 1, // Mon start
      totalDays: 30,
    }
  };

  const currentConf = calendarConfig[currentMonth];
  const blankDays = Array(currentConf.startOffset).fill(null);
  const actualDays = Array.from({ length: currentConf.totalDays }, (_, i) => String(i + 1).padStart(2, "0"));

  const filteredEvents = events.filter(e => e.month === currentMonth);
  const dayEvents = selectedDay ? filteredEvents.filter(e => e.day === selectedDay) : [];

  const handleToggleMonth = () => {
    const next = currentMonth === "MAY" ? "JUN" : "MAY";
    setCurrentMonth(next);
    setSelectedDay("01"); // Reset day to first of month
  };

  const handleToggleRsvp = (id: string) => {
    if (rsvpList.includes(id)) {
      setRsvpList(prev => prev.filter(item => item !== id));
    } else {
      setRsvpList(prev => [...prev, id]);
    }
  };

  const handlePostCustomEvent = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const customEvt: UniversityEvent = {
      id: `custom-${Date.now()}`,
      title: newTitle,
      koreanTitle: `${newTitle} [My Schedule]`,
      description: newDesc || "개인 스터디 및 약속 일정입니다.",
      date: `2026-${currentMonth === "MAY" ? "05" : "06"}-${newDay}`,
      day: newDay.padStart(2, "0"),
      month: currentMonth,
      category: "Academic",
      location: newLoc || "상생협력 라운지",
      time: newTime || "무관",
      featured: false
    };

    onAddCustomEvent(customEvt);
    setSelectedDay(newDay.padStart(2, "0"));
    
    // Clear Form
    setNewTitle("");
    setNewDesc("");
    setNewLoc("");
    setShowAddForm(false);
  };

  return (
    <div className="py-10 bg-brand-surface font-sans" id="calendar-subpage">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-primary-container mb-6 cursor-pointer"
          id="calendar-back-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === "ko" ? "메인 화면으로 돌아가기" : "Back to Home"}</span>
        </button>

        {/* Header */}
        <div className="bg-white border border-brand-outline-variant/30 rounded-lg p-6 md:p-8 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-sans font-bold text-brand-on-surface flex items-center gap-2">
              <CalendarDays className="w-8 h-8 text-brand-primary" />
              {lang === "ko" ? "캠퍼스 학사 및 문화행사 캘린더" : "Academic & Campus Events Calendar"}
            </h1>
            <p className="text-sm text-brand-on-surface-variant mt-2 max-w-2xl leading-relaxed">
              {lang === "ko"
                ? "청주대학교의 주요 대동제 축제, 취업 설명회 및 교내 학술 일정을 한눈에 조망하고 필요한 일정을 내 플래너에 예약 주관할 수 있습니다."
                : "Browse school festivals, study hackathons, and company recruitments. Coordinate with your friends easily."}
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 bg-brand-primary hover:bg-brand-primary-container text-white text-xs font-semibold rounded-md flex items-center gap-1.5 cursor-pointer"
            id="btn-trigger-add-form"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{lang === "ko" ? "내 주간일정 등록" : "Add Personal Plan"}</span>
          </button>
        </div>

        {/* Planner View Split Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Calendar visual grid card (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-brand-outline-variant/30 rounded-lg p-6 sm:p-8" id="visual-calendar-box">
            
            {/* Month Navigator Header */}
            <div className="flex justify-between items-center mb-6">
              <button
                onClick={handleToggleMonth}
                className="p-1.5 border border-brand-outline-variant/35 rounded hover:bg-brand-surface font-semibold text-xs cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <h2 className="text-lg font-bold font-sans text-brand-on-surface">
                {currentConf.name}
              </h2>

              <button
                onClick={handleToggleMonth}
                className="p-1.5 border border-brand-outline-variant/35 rounded hover:bg-brand-surface font-semibold text-xs cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Weekdays indicator */}
            <div className="grid grid-cols-7 gap-1 text-center font-bold text-xs text-brand-on-surface-variant mb-2 font-mono">
              <span className="text-rose-600">SUN</span>
              <span>MON</span>
              <span>TUE</span>
              <span>WED</span>
              <span>THU</span>
              <span>FRI</span>
              <span className="text-brand-primary">SAT</span>
            </div>

            {/* Grid Days */}
            <div className="grid grid-cols-7 gap-2.5">
              {/* Pre Blank Days */}
              {blankDays.map((_, idx) => (
                <div key={`blank-${idx}`} className="aspect-square bg-slate-50/50 rounded-md" />
              ))}

              {/* Month actual Days */}
              {actualDays.map((day) => {
                const isSelected = selectedDay === day;
                const dailyEventsList = filteredEvents.filter(e => e.day === day);
                const hasEvent = dailyEventsList.length > 0;
                const hasCustom = dailyEventsList.some(e => e.id.startsWith("custom"));

                return (
                  <button
                    key={day}
                    onClick={() => {
                      setSelectedDay(day);
                      setShowAddForm(false);
                    }}
                    className={`aspect-square rounded-md p-1.5 flex flex-col justify-between transition-all relative border ${
                      isSelected
                        ? "bg-brand-primary border-brand-primary text-white scale-103 font-bold"
                        : hasEvent
                        ? "bg-indigo-50/60 border-indigo-200 text-brand-primary hover:bg-indigo-100"
                        : "bg-white border-brand-outline-variant/20 text-brand-on-surface hover:bg-brand-surface"
                    }`}
                    id={`day-square-${day}`}
                  >
                    <span className="text-xs font-mono font-medium">{Number(day)}</span>
                    
                    {/* Event indicators dots near the bottom */}
                    {hasEvent ? (
                      <div className="flex justify-center gap-1 w-full" id={`dots-${day}`}>
                        {dailyEventsList.map((e, index) => (
                          <span
                            key={index}
                            className={`w-1.5 h-1.5 rounded-full ${
                              isSelected 
                                ? "bg-white" 
                                : e.id.startsWith("custom")
                                ? "bg-amber-500"
                                : "bg-brand-primary"
                            }`}
                          />
                        ))}
                      </div>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-brand-outline-variant/15 text-[11px] text-brand-on-surface-variant flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-primary" />
                정규 대외 행사
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                내 개인 스터디 일정
              </span>
            </div>
          </div>

          {/* Day Activities Sidebar Panel (5 cols) */}
          <div className="lg:col-span-5" id="calendar-day-sidebar">
            
            {showAddForm ? (
              <div className="bg-white border border-brand-outline-variant/30 rounded-lg p-6 sticky top-24">
                <h3 className="text-base font-bold text-brand-on-surface mb-4">
                  {currentMonth === "MAY" ? "5월" : "6월"} 내 개인 일정 새로 기입
                </h3>
                
                <form onSubmit={handlePostCustomEvent} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-brand-on-surface-variant mb-1">일정명 (Subject)</label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 bg-brand-surface border border-brand-outline-variant/60 rounded text-xs outline-none focus:border-brand-primary"
                      placeholder="e.g. 캡스톤 멘토링 회의"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-brand-on-surface-variant mb-1">날짜 (일)</label>
                      <select
                        className="w-full px-3 py-2 bg-brand-surface border border-brand-outline-variant/60 rounded text-xs outline-none focus:border-brand-primary"
                        value={newDay}
                        onChange={(e) => setNewDay(e.target.value)}
                      >
                        {Array.from({ length: currentConf.totalDays }, (_, i) => String(i + 1)).map(d => (
                          <option key={d} value={d}>{d}일</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-brand-on-surface-variant mb-1 font-mono">시간 (Time)</label>
                      <input
                        type="text"
                        placeholder="16:00"
                        className="w-full px-3 py-2 bg-brand-surface border border-brand-outline-variant/60 rounded text-xs outline-none focus:border-brand-primary"
                        value={newTime}
                        onChange={(e) => setNewTime(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-brand-on-surface-variant mb-1">위소(Location)</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 bg-brand-surface border border-brand-outline-variant/60 rounded text-xs outline-none focus:border-brand-primary"
                      placeholder="e.g. 중앙도서관 3층 협업부스"
                      value={newLoc}
                      onChange={(e) => setNewLoc(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-brand-on-surface-variant mb-1">설명 및 세부내용</label>
                    <textarea
                      className="w-full px-3 py-2 bg-brand-surface border border-brand-outline-variant/60 rounded text-xs outline-none focus:border-brand-primary resize-none"
                      rows={2}
                      placeholder="상세 내용을 입력해 주세요."
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                    />
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="flex-1 py-1.5 border border-brand-outline-variant text-[11px] font-semibold rounded"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-1.5 bg-brand-primary text-white text-[11px] font-semibold rounded hover:bg-brand-primary-container"
                    >
                      달력에 주입 등록
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="bg-white border border-brand-outline-variant/30 rounded-lg p-6 sticky top-24" id="detailed-day-list">
                <div className="border-b border-brand-outline-variant/20 pb-3 mb-4">
                  <span className="text-[10px] font-bold text-brand-primary bg-brand-primary-light/20 px-2 py-0.5 rounded font-sans uppercase">
                    Daily Schedule
                  </span>
                  <h3 className="text-lg font-bold text-brand-on-surface font-sans mt-1">
                    {currentConf.name} {selectedDay ? `${Number(selectedDay)}일의 일정` : "전체 일정 보기"}
                  </h3>
                </div>

                {dayEvents.length > 0 ? (
                  <div className="space-y-4">
                    {dayEvents.map((evt) => {
                      const isRsvp = rsvpList.includes(evt.id);
                      const isCustom = evt.id.startsWith("custom");

                      return (
                        <div key={evt.id} className="p-4 bg-brand-surface border border-brand-outline-variant/20 rounded-lg flex flex-col justify-between hover:shadow-sm transition-all" id={`event-detail-${evt.id}`}>
                          <div>
                            <span className={`text-[9px] font-semibold px-2 py-0.5 rounded ${
                              isCustom ? "bg-amber-100 text-amber-800" : "bg-brand-primary-light/35 text-brand-primary-dark"
                            }`}>
                              {evt.category}
                            </span>
                            <h4 className="text-sm font-bold text-brand-on-surface mt-2">
                              {lang === "ko" ? evt.koreanTitle : evt.title}
                            </h4>
                            <p className="text-xs text-brand-on-surface-variant/95 leading-relaxed mt-1.5">
                              {evt.description}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-brand-outline-variant/10 text-[10px] text-brand-on-surface-variant space-y-1.5">
                            <p className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-brand-primary" />
                              <span className="font-semibold">{evt.time}</span>
                            </p>
                            <p className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-brand-primary" />
                              <span className="font-semibold line-clamp-1">{evt.location}</span>
                            </p>
                          </div>

                          {!isCustom && (
                            <div className="mt-4 pt-2">
                              <button
                                onClick={() => handleToggleRsvp(evt.id)}
                                className={`w-full py-2.5 rounded text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                                  isRsvp
                                    ? "bg-emerald-50 text-emerald-800 border-emerald-400 border font-semibold"
                                    : "bg-brand-primary hover:bg-brand-primary-container text-white"
                                }`}
                              >
                                {isRsvp ? (
                                  <>
                                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                                    <span>행사용 RSVP 예약중</span>
                                  </>
                                ) : (
                                  <>
                                    <Bookmark className="w-3.5 h-3.5" />
                                    <span>행사 알림 받기 (RSVP)</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12 text-brand-on-surface-variant">
                    <CalendarDays className="w-10 h-10 mx-auto text-brand-outline/80 mb-3" />
                    <p className="text-xs font-semibold">이 날짜에는 등록된 일정이 없습니다.</p>
                    <button
                      onClick={() => setShowAddForm(true)}
                      className="text-[10px] text-brand-primary underline font-bold mt-2 hover:text-brand-primary-container"
                    >
                      + 지금 시간대 개인 일정 추가하기
                    </button>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
