import {useState} from 'react';
import {IMAGES} from '../data/apartmentData';

export function SitePlanSection() {
  const [viewMode, setViewMode] = useState<'blueprint' | 'aerial'>('blueprint');

  return (
    <section
      id="siteplan"
      className="py-20 lg:py-28 bg-[#FFFDF8] border-b border-[#EADCB8]/70"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#9E7318] mb-2.5">
              03. 단지배치도
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1911] leading-tight text-balance">
              남향 위주 배치와 지상에 차가 없는 공원형 단지
            </h2>
            <p className="mt-3 text-base text-[#594D39] leading-relaxed">
              101동~111동 전 동을 남향 위주로 배치하고 103동 앞 주출입구(12m 도로), 35m 도로 변 근린생활시설,
              어린이집, 어린이놀이터 1~3, 중앙광장, 피트니스·골프연습장 및 동측 완충녹지를 조화롭게 설계했습니다.
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-lg bg-[#EFE5C9] border border-[#DFC98E]/75 shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('blueprint')}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'blueprint'
                  ? 'bg-[#FFFDF8] text-[#8E6410] shadow-xs'
                  : 'text-[#5C4E37] hover:text-[#1E1911]'
              }`}
            >
              교육자료 단지배치도
            </button>
            <button
              type="button"
              onClick={() => setViewMode('aerial')}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'aerial'
                  ? 'bg-[#FFFDF8] text-[#8E6410] shadow-xs'
                  : 'text-[#5C4E37] hover:text-[#1E1911]'
              }`}
            >
              단지 조감도
            </button>
          </div>
        </div>

        {/* Exact Official Education Material Site Plan (No interactive dong selector, no extra block below) */}
        <div className="rounded-2xl bg-[#FAF5E7] border border-[#DFC98E]/75 p-4 sm:p-6">
          <div className="relative w-full overflow-hidden rounded-xl border border-[#DFC98E] bg-[#EAE4D3]">
            <img
              src={viewMode === 'blueprint' ? IMAGES.pdfSitePlan : IMAGES.pdfAerial}
              alt={
                viewMode === 'blueprint'
                  ? '군산 경남아너스빌 디오션 교육자료 11페이지 실제 단지배치도 (103동 앞 주출입구)'
                  : '군산 경남아너스빌 디오션 교육자료 10페이지 조감도 (101동~111동)'
              }
              className="w-full h-auto block"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#5E4F37] px-1">
            <div>
              총 11개 동 (101동 ~ 111동) · 주출입구(103동 앞 12m 도로) · 근린생활시설(35m 도로변)
            </div>
            <div className="tabular-nums text-[#8A6112] font-semibold">
              중앙광장 · 어린이집 · 피트니스/골프연습장 · 게스트하우스 · 완충녹지
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
