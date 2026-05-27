import { motion } from "motion/react";
import { Sparkles, ArrowRight } from "lucide-react";

interface HeroProps {
  lang: "ko" | "en";
  onExploreClubs: () => void;
}

export default function Hero({ lang, onExploreClubs }: HeroProps) {
  return (
    <section className="relative h-[480px] md:h-[520px] lg:h-[580px] overflow-hidden flex items-center bg-black" id="hero-section">
      {/* Background Image with Dark Gradient Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=85"
          className="w-full h-full object-cover object-top opacity-70"
          alt="Cheongju University Campus Life"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary-dark/90 via-brand-primary-dark/65 to-transparent md:to-brand-primary-dark/20" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-surface to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 text-white">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          {/* Tag Category */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-primary/80 border border-brand-primary-light/30 backdrop-blur-md text-xs font-semibold tracking-wider text-brand-primary-light uppercase mb-6" id="student-badge">
            <Sparkles className="w-3.5 h-3.5" />
            Student Experience
          </span>

          {/* Core Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight leading-tight md:leading-none text-white drop-shadow-md mb-6" id="hero-title">
            Vibrant Campus Life
          </h1>

          {/* Subtitle */}
          <p className="text-sm md:text-base lg:text-lg text-slate-200/90 leading-relaxed font-normal mb-8 max-w-xl font-sans" id="hero-subtitle">
            {lang === "ko" 
              ? "청주대학교 캠퍼스에서 펼쳐지는 다양한 활동, 최신 시설, 그리고 열정적인 학생 커뮤니티를 만나보세요. 여러분의 대학 생활이 더욱 풍성해집니다."
              : "Discover the vibrant student organizations, modern facilities, and enthusiastic student body waiting for you at Cheongju University. Enrich your college experience."
            }
          </p>

          {/* Quick links to explore */}
          <div className="flex flex-wrap gap-4" id="hero-actions">
            <button
              onClick={onExploreClubs}
              className="px-6 py-3 rounded-md bg-brand-primary text-white font-medium hover:bg-brand-primary-container hover:shadow-lg transition-all flex items-center gap-2 group cursor-pointer"
              id="hero-clubs-btn"
            >
              <span>{lang === "ko" ? "동아리 둘러보기" : "Explore Clubs & Groups"}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#upcoming-events"
              className="px-5 py-3 rounded-md bg-white/10 hover:bg-white/20 border border-white/25 text-white/95 font-medium transition-all"
              id="hero-events-btn"
            >
              {lang === "ko" ? "행사 일정 확인" : "Check Events Calendar"}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
