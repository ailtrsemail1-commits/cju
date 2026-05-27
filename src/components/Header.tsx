import { useState } from "react";
import { Globe, Search, Menu, X, GraduationCap } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: "ko" | "en";
  setLang: (lang: "ko" | "en") => void;
}

export default function Header({ activeTab, setActiveTab, lang, setLang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "home", label: lang === "ko" ? "홈" : "Home" },
    { id: "academics", label: lang === "ko" ? "학사안내" : "Academics" },
    { id: "campus-life", label: lang === "ko" ? "대학생활" : "Campus Life" },
    { id: "admissions", label: lang === "ko" ? "입학정보" : "Admissions" },
    { id: "contact", label: lang === "ko" ? "연락처" : "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm/90 border-b border-brand-outline-variant/30 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div 
            onClick={() => setActiveTab("campus-life")}
            className="flex items-center gap-3 cursor-pointer group"
            id="logo-container"
          >
            <div className="w-10 h-10 rounded-md bg-brand-primary flex items-center justify-center text-white transition-transform group-hover:scale-105">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="font-sans font-extrabold text-2xl tracking-tight text-brand-primary">
                Cheongju <span className="text-brand-primary-container font-semibold">University</span>
              </span>
              <p className="text-[9px] font-mono uppercase tracking-widest text-brand-secondary text-right -mt-1 font-bold">
                청주대학교
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex space-x-8" id="desktop-nav">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`relative py-2 text-sm font-medium tracking-wide transition-colors ${
                  activeTab === item.id
                    ? "text-brand-primary font-bold"
                    : "text-brand-on-surface-variant hover:text-brand-primary"
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-[-16px] left-0 right-0 h-[3px] bg-brand-primary rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Actions Column */}
          <div className="hidden md:flex items-center space-x-5" id="header-actions">
            {/* Language Switch */}
            <button
              onClick={() => setLang(lang === "ko" ? "en" : "ko")}
              className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 border border-brand-outline-variant/60 rounded-md text-brand-on-surface-variant hover:border-brand-primary hover:text-brand-primary transition-all cursor-pointer"
              title="Change Language"
              id="lang-btn"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === "ko" ? "EN" : "한글"}</span>
            </button>
            
            <button 
              onClick={() => setActiveTab("campus-life")}
              className="p-2 text-brand-on-surface hover:text-brand-primary hover:bg-brand-surface rounded-full transition-all cursor-pointer"
              aria-label="Search site"
              id="search-btn"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile hamburger menu button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "ko" ? "en" : "ko")}
              className="flex items-center gap-1 text-[11px] font-bold px-2 py-1 border border-brand-outline-variant rounded text-brand-on-surface"
              id="mobile-lang-btn"
            >
              <Globe className="w-3 h-3" />
              <span>{lang === "ko" ? "EN" : "한글"}</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-brand-on-surface hover:bg-brand-surface focus:outline-none"
              aria-expanded={mobileMenuOpen}
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-brand-outline-variant/30" id="mobile-menu">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base ${
                  activeTab === item.id
                    ? "bg-brand-secondary-container/20 text-brand-primary font-bold"
                    : "text-brand-on-surface-variant hover:bg-brand-surface hover:text-brand-primary"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
