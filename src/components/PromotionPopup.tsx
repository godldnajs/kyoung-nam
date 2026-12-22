import {Phone, X, CheckCircle2, Sparkles} from 'lucide-react';
import {CONTACT_PHONE, SPECIAL_BENEFITS} from '../data/apartmentData';

interface PromotionPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onHideToday: () => void;
  onGoToReservation: () => void;
}

export function PromotionPopup({
  isOpen,
  onClose,
  onHideToday,
  onGoToReservation,
}: PromotionPopupProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A11]/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-popup-title"
    >
      <div className="relative w-full max-w-[520px] rounded-2xl bg-[#FFFDF8] border border-[#D4AF37]/45 shadow-2xl overflow-hidden">
        {/* Top Luminous Gold Banner */}
        <div className="gold-shimmer-surface px-6 pt-7 pb-5 border-b border-[#D4AF37]/25">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#9A6F14] mb-1.5">
                군산시 조촌동 · 즉시입주 특별 혜택 안내
              </p>
              <h2
                id="promo-popup-title"
                className="text-2xl sm:text-[26px] font-bold text-[#1F1A11] leading-snug"
              >
                군산 경남아너스빌 디오션
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="혜택 안내 팝업 닫기"
              className="w-10 h-10 -mr-2 -mt-2 flex items-center justify-center rounded-full text-[#5B4D36] hover:bg-[#EBD9A8]/50 hover:text-[#1F1A11] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 6 Core Benefits */}
        <div className="px-6 py-4 space-y-2 bg-[#FFFDF8] max-h-[55vh] overflow-y-auto">
          {SPECIAL_BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="flex items-center justify-between gap-4 px-4 py-2.5 rounded-xl bg-[#FAF4E4] border border-[#E5D3A3]/70"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-[#A97C1B] shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#231D14]">{benefit.title}</div>
                  <div className="text-xs text-[#6B5D45] truncate">{benefit.detail}</div>
                </div>
              </div>
              <span className="text-sm sm:text-[15px] font-bold text-[#8E6410] whitespace-nowrap shrink-0 tabular-nums">
                {benefit.emphasis}
              </span>
            </div>
          ))}
        </div>

        {/* Consultation Phone & Action Footer */}
        <div className="px-6 pb-6 pt-2 bg-[#FFFDF8]">
          <div className="rounded-xl bg-gradient-to-r from-[#F9F0D6] via-[#FBF5E4] to-[#F5E7BE] border border-[#D4AF37]/40 px-5 py-4 text-center mb-4">
            <div className="text-xs font-medium text-[#705B35] mb-1">
              분양 · 입주 조건 및 잔여세대 상담문의
            </div>
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="inline-flex items-center justify-center gap-2 text-2xl sm:text-[28px] font-bold tracking-tight text-[#8A5E08] hover:text-[#6E4903] transition-colors tabular-nums"
            >
              <Phone className="w-5 h-5" />
              <span>{CONTACT_PHONE}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={onGoToReservation}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-semibold text-white gold-btn-gradient shadow-xs transition-all cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>방문예약 등록하기</span>
            </button>
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-semibold text-[#7E5912] bg-[#F7EED5] hover:bg-[#EFE0B8] border border-[#D4AF37]/40 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>전화 연결</span>
            </a>
          </div>

          <div className="mt-4 pt-3 border-t border-[#EAE0C8] flex items-center justify-between text-xs text-[#6B5D45]">
            <button
              type="button"
              onClick={onHideToday}
              className="hover:text-[#1F1A11] underline underline-offset-4 cursor-pointer py-1"
            >
              오늘 하루 보지 않기
            </button>
            <button
              type="button"
              onClick={onClose}
              className="font-medium text-[#4A3E2A] hover:text-[#1F1A11] cursor-pointer py-1 px-2"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
