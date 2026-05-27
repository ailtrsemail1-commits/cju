import { CalendarDays, ArrowRight } from "lucide-react";
import { UniversityEvent } from "../types";

interface EventsSectionProps {
  lang: "ko" | "en";
  events: UniversityEvent[];
  onNavigateToCalendar: () => void;
  onSelectEvent: (event: UniversityEvent) => void;
}

export default function EventsSection({ lang, events, onNavigateToCalendar, onSelectEvent }: EventsSectionProps) {
  // We only show the featured/top 3 events on the homepage, matching the design exactly
  const displayEvents = events.slice(0, 3);

  return (
    <section className="py-16 bg-brand-surface border-t border-brand-outline-variant/25" id="upcoming-events">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Row header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-md bg-white border border-brand-outline-variant/30 text-brand-primary">
              <CalendarDays className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-sans font-bold text-brand-on-surface tracking-tight" id="events-heading">
                Upcoming Campus Events
              </h2>
              <p className="text-sm text-brand-on-surface-variant font-sans mt-0.5">
                {lang === "ko" ? "주요 학사 일정 및 캠퍼스 행사" : "Key academic timelines and university life festivities."}
              </p>
            </div>
          </div>

          <button
            onClick={onNavigateToCalendar}
            className="px-5 py-2.5 rounded bg-[#003e6f] hover:bg-brand-primary-container text-white text-xs sm:text-sm font-semibold tracking-wide shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
            id="btn-goto-calendar"
          >
            <span>{lang === "ko" ? "달력 전체 보기" : "View Calendar"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Columns Row Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="events-grid">
          {displayEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => onSelectEvent(event)}
              className="bg-white border border-brand-outline-variant/30 rounded-lg p-6 flex gap-4 transition-all duration-300 hover:shadow-md hover:border-brand-primary/40 cursor-pointer group"
              id={`event-item-${event.id}`}
            >
              {/* Date Block Left */}
              <div className="flex-shrink-0 flex flex-col items-center justify-center w-16 h-18 bg-[#ebeef1] rounded font-sans" id="event-date-block">
                <span className="text-2xl font-extrabold text-brand-primary tracking-tight leading-none">
                  {event.day}
                </span>
                <span className="text-[10px] font-bold text-brand-on-surface-variant tracking-wider uppercase mt-1">
                  {event.month}
                </span>
              </div>

              {/* Title and details Right */}
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-sans font-bold text-brand-on-surface group-hover:text-brand-primary transition-colors line-clamp-1">
                    {lang === "ko" ? event.koreanTitle : event.title}
                  </h3>
                  <p className="text-xs text-brand-on-surface-variant/90 leading-relaxed font-sans mt-1.5 line-clamp-2">
                    {event.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 mt-4 text-[11px] font-bold text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>{lang === "ko" ? "상세 보기 >" : "View Live Info >"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
