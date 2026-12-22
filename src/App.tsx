import {useEffect, useState} from 'react';
import {Phone, Sparkles, ArrowRight, Menu, X} from 'lucide-react';
import {CONTACT_PHONE, IMAGES, SPECIAL_BENEFITS} from './data/apartmentData';
import {PromotionPopup} from './components/PromotionPopup';
import {ProjectOverviewSection} from './components/ProjectOverviewSection';
import {LocationSection} from './components/LocationSection';
import {SitePlanSection} from './components/SitePlanSection';
import {FloorPlansSection} from './components/FloorPlansSection';
import {VisitReservationSection} from './components/VisitReservationSection';

const POPUP_STORAGE_KEY = 'honorsville_popup_hidden_until';

export default function App() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [preselectedType, setPreselectedType] = useState('84㎡ A');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    try {
      const hiddenUntil = localStorage.getItem(POPUP_STORAGE_KEY);
      if (!hiddenUntil || Date.now() > Number(hiddenUntil)) {
        setIsPopupOpen(true);
      }
    } catch {
      setIsPopupOpen(true);
    }
  }, []);

  const handleHideToday = () => {
    try {
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      localStorage.setItem(POPUP_STORAGE_KEY, String(endOfDay.getTime()));
    } catch {
      // Ignore storage failures
    }
    setIsPopupOpen(false);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectTypeForVisit = (typeName: string) => {
    setPreselectedType(typeName);
    scrollToSection('reservation');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#231D14]">
      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FFFDF8]/95 backdrop-blur-md border-b border-[#E7D8B1]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-serif-kr text-lg sm:text-xl font-bold tracking-tight text-[#1E1911] whitespace-nowrap shrink-0"
          >
            군산 경남아너스빌 디오션
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links (No 동호수배치도) */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#594D39]"
          >
            <a
              href="#overview"
              className="hover:text-[#966C15] transition-colors whitespace-nowrap shrink-0"
            >
              사업개요
            </a>
            <a
              href="#location"
              className="hover:text-[#966C15] transition-colors whitespace-nowrap shrink-0"
            >
              광역위치도
            </a>
            <a
              href="#siteplan"
              className="hover:text-[#966C15] transition-colors whitespace-nowrap shrink-0"
            >
              단지배치도
            </a>
            <a
              href="#types"
              className="hover:text-[#966C15] transition-colors whitespace-nowrap shrink-0"
            >
              타입안내
            </a>
            <a
              href="#reservation"
              className="hover:text-[#966C15] transition-colors whitespace-nowrap shrink-0"
            >
              방문예약
            </a>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white gold-btn-gradient shadow-xs transition-all whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{CONTACT_PHONE}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-[#3B3121] hover:bg-[#F5EBD1] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-[#E7D8B1] bg-[#FFFDF8] px-5 py-4 flex flex-col gap-3 text-sm font-medium text-[#3B3121]">
            <button
              type="button"
              onClick={() => scrollToSection('overview')}
              className="text-left py-2 hover:text-[#966C15]"
            >
              사업개요
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('location')}
              className="text-left py-2 hover:text-[#966C15]"
            >
              광역위치도
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('siteplan')}
              className="text-left py-2 hover:text-[#966C15]"
            >
              단지배치도
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('types')}
              className="text-left py-2 hover:text-[#966C15]"
            >
              타입안내
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('reservation')}
              className="text-left py-2 font-semibold text-[#966C15]"
            >
              방문예약 등록
            </button>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#F7EED5]">
          <div className="relative min-h-[540px] lg:min-h-[640px] flex items-center">
            <img
              src={IMAGES.hero}
              alt="군산 경남아너스빌 디오션 단지 외관"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Bright Luminous Golden-Warm Scrim for Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF7]/95 via-[#FFFDF7]/80 to-[#FFFDF7]/25 lg:to-transparent" />

            <div className="relative z-10 max-w-[1200px] mx-auto w-full px-5 sm:px-8 py-16 lg:py-24">
              <div className="max-w-xl">
                <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#8E6410] mb-3">
                  전북 군산시 조촌동 739-70 · 총 873세대 즉시입주
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#1E1911] leading-[1.18] text-balance">
                  조촌동 디오션의 중심,
                  <br />
                  <span className="text-[#966C15]">황금빛 자부심</span>을 소유하다
                </h1>
                <p className="mt-5 text-base sm:text-lg text-[#453A29] leading-relaxed max-w-lg">
                  완성된 디오션시티 인프라와 매미산의 쾌적한 숲세권,
                  지금 바로 입주 가능한 29층 랜드마크 대단지를 만나보세요.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('reservation')}
                    className="inline-flex items-center gap-1.5 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-bold text-white gold-btn-gradient shadow-sm transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>방문예약 등록하기</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPopupOpen(true)}
                    className="inline-flex items-center gap-1.5 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-semibold text-[#7E5912] bg-[#FFFDF8]/95 hover:bg-[#FAF2DC] border border-[#D4AF37]/55 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#A97C1B]" />
                    <span>특별 입주혜택 안내</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 6-Benefit Ribbon Below Hero Split */}
          <div className="bg-[#FFFDF8] border-y border-[#E6D6AE]">
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-5">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-[#EFE3C4]">
                {SPECIAL_BENEFITS.map((item) => (
                  <div key={item.title} className="pt-2 sm:pt-0 sm:pl-4 first:pl-0">
                    <div className="text-xs text-[#705F42]">{item.title}</div>
                    <div className="text-sm xl:text-[15px] font-bold text-[#8E6410] mt-0.5 tabular-nums leading-snug">
                      {item.emphasis}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 01. 사업개요 */}
        <ProjectOverviewSection />

        {/* 02. 광역위치도 & 매미산 풍경 */}
        <LocationSection />

        {/* 03. 단지배치도 (Directly flows into 타입안내 with no extra bridge or dong selector) */}
        <SitePlanSection />

        {/* 04. 타입안내 */}
        <FloorPlansSection onSelectTypeForVisit={handleSelectTypeForVisit} />

        {/* 수상 내역 안내 배너 (방문예약 상단) */}
        <section
          aria-label="수상 및 평가 내역"
          className="py-16 lg:py-20 bg-[#FFFDF8] border-b border-[#EADCB8]/70"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="rounded-2xl bg-[#FAF5E7] border border-[#DFC98E]/75 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#9E7318] mb-2.5">
                  AWARD &amp; TRUST
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1911] leading-snug text-balance">
                  2026 상반기 한경주거문화대상
                  <br />
                  <span className="text-[#966C15]">아파트대상 수상</span>의 영예
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#594D39] leading-relaxed">
                  군산 경남아너스빌 디오션이 주거 공간의 완성도와 입지 가치를 인정받아
                  2026 상반기 한경주거문화대상 아파트대상을 수상했습니다.
                </p>
                <div className="mt-6 pt-5 border-t border-[#E6D6AE] space-y-2.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[#705F42]">수상 내역</span>
                    <span className="font-bold text-[#1E1911] text-right">
                      2026 상반기 한경주거문화대상 아파트대상
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[#705F42]">시공 신뢰도</span>
                    <span className="font-bold text-[#8E6410] text-right">
                      SM경남기업 2025·2026년 2년 연속 국토부 상호협력평가 최우수 등급
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className="w-full max-w-[440px] rounded-2xl overflow-hidden border border-[#D4AF37]/60 shadow-md bg-[#071636]">
                  <img
                    src="/assets/aistudio/___be5cd979.jpg"
                    alt="군산 경남아너스빌 디오션 2026 상반기 한경주거문화대상 아파트대상 수상 및 SM경남기업 2년 연속 국토부 상호협력평가 최우수 등급"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05. 방문예약등록 / 관심고객등록 */}
        <VisitReservationSection preselectedType={preselectedType} />
      </main>

      {/* Clean Quiet Footer */}
      <footer className="bg-[#F6EED9] border-t border-[#DFC98E] py-12">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row justify-between gap-8">
          <div>
            <div className="font-serif-kr text-xl font-bold text-[#1E1911]">
              군산 경남아너스빌 디오션
            </div>
            <p className="mt-2 text-sm text-[#5C4E37]">
              전북특별자치도 군산시 조촌동 739-70번지 일원 · 시행·시공 SM경남기업
            </p>
            <p className="mt-2 text-xs text-[#7B6B4F] max-w-xl leading-relaxed">
              본 페이지의 CG, 평면도 및 안내 사항은 소비자의 이해를 돕기 위해 제작된 것으로
              실제 시공 및 인허가 과정에 따라 일부 차이가 있을 수 있으며, 세부 분양 조건은
              상담문의({CONTACT_PHONE})를 통해 확인하시기 바랍니다.
            </p>
          </div>

          <div className="md:text-right shrink-0">
            <div className="text-xs font-semibold text-[#8E6410]">대표 상담문의</div>
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="inline-block mt-1 text-2xl font-bold text-[#7C5409] hover:text-[#5F3F04] tabular-nums"
            >
              {CONTACT_PHONE}
            </a>
            <div className="mt-2 text-xs text-[#6B5D45]">
              © 2026 군산 경남아너스빌 디오션. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Main Page Special Benefit Popup */}
      <PromotionPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        onHideToday={handleHideToday}
        onGoToReservation={() => {
          setIsPopupOpen(false);
          scrollToSection('reservation');
        }}
      />
    </div>
  );
}
