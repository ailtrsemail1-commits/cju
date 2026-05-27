interface FooterProps {
  lang: "ko" | "en";
  onTabChange: (tab: string) => void;
}

export default function Footer({ lang, onTabChange }: FooterProps) {
  return (
    <footer className="bg-white border-t border-brand-outline-variant/30 py-12 text-sm text-brand-on-surface-variant font-sans" id="footer-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-8 border-b border-brand-outline-variant/10">
          <div>
            <span className="text-lg font-bold text-brand-primary">Cheongju University</span>
            <p className="text-xs text-brand-on-surface-variant/70 mt-1 max-w-md">
              {lang === "ko"
                ? "청주대학교는 학생 중심의 교육 혁신과 역동적인 학문 생태계를 조성하여 글로벌 리더로 도약할 기회를 선물합니다."
                : "Cheongju University cultivates global leaders through student-centered educational innovation and a dynamic academic ecosystem."}
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-xs font-medium text-brand-on-surface-variant">
            <button onClick={() => onTabChange("privacy")} className="hover:text-brand-primary transition-colors cursor-pointer">
              {lang === "ko" ? "개인정보처리방침" : "Privacy Policy"}
            </button>
            <button onClick={() => onTabChange("campus-life")} className="hover:text-brand-primary transition-colors cursor-pointer">
              {lang === "ko" ? "캠퍼스 맵" : "Campus Map"}
            </button>
            <button onClick={() => onTabChange("contact")} className="hover:text-brand-primary transition-colors cursor-pointer">
              {lang === "ko" ? "전화번호 안내" : "Directory"}
            </button>
            <button onClick={() => onTabChange("library")} className="hover:text-brand-primary transition-colors cursor-pointer">
              {lang === "ko" ? "중앙도서관" : "Library"}
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 text-xs text-brand-on-surface-variant/60">
          <p>© 2024 Cheongju University. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono select-all bg-brand-surface px-2 py-1 rounded">
              Local: (043) 229-8114 | Chungcheongbuk-do, Cheongju-si, Sangdang-gu, Daeseong-ro 298
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
