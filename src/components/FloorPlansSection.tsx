import {useState} from 'react';
import {Check, ArrowRight} from 'lucide-react';
import {FLOOR_PLAN_TYPES, IMAGES, type FloorPlanType} from '../data/apartmentData';
import {RealFloorPlanSvg} from './RealFloorPlanSvg';

interface FloorPlansSectionProps {
  onSelectTypeForVisit: (typeName: string) => void;
}

function getFloorPlanMedia(typeId: FloorPlanType['id']) {
  switch (typeId) {
    case '84A':
      return {
        blueprint: IMAGES.pdfFloor84a,
        plan3d: IMAGES.floorplan3d84a,
        interior: IMAGES.interior,
        interiorLabel: '84㎡ A · 4.8m 광폭 거실 인테리어',
      };
    case '84B':
      return {
        blueprint: IMAGES.pdfFloor84b,
        plan3d: IMAGES.floorplan3d84b,
        interior: IMAGES.interior,
        interiorLabel: '84㎡ B · 채광 특화 거실 인테리어',
      };
    case '84C':
      return {
        blueprint: IMAGES.pdfFloor84c,
        plan3d: IMAGES.floorplan3d84c,
        interior: IMAGES.interiorKitchen,
        interiorLabel: '84㎡ C · 와이드 주방 · 다이닝 인테리어',
      };
    case '84D':
      return {
        blueprint: IMAGES.pdfFloor84d,
        plan3d: IMAGES.floorplan3d84d,
        interior: IMAGES.interiorKitchen,
        interiorLabel: '84㎡ D · 확장형 와이드 주방 인테리어',
      };
    case '84E':
      return {
        blueprint: IMAGES.pdfFloor84e,
        plan3d: IMAGES.floorplan3d84e,
        interior: IMAGES.interior,
        interiorLabel: '84㎡ E · 모던 라이프 인테리어',
      };
    case '105':
      return {
        blueprint: null,
        plan3d: IMAGES.floorplan3d105Pent,
        interior: IMAGES.penthouse,
        interiorLabel: '105㎡ · 최상층 전용 스카이 테라스 야경',
      };
  }
}

export function FloorPlansSection({onSelectTypeForVisit}: FloorPlansSectionProps) {
  const [selectedId, setSelectedId] = useState<FloorPlanType['id']>('84A');
  const [viewMode, setViewMode] = useState<'blueprint' | 'plan3d' | 'interior'>('blueprint');

  const activeType =
    FLOOR_PLAN_TYPES.find((item) => item.id === selectedId) ?? FLOOR_PLAN_TYPES[0];
  const media = getFloorPlanMedia(activeType.id);

  return (
    <section
      id="types"
      className="py-20 lg:py-28 bg-[#FAF5E7] border-b border-[#EADCB8]/70"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#9E7318] mb-2.5">
              04. 타입 안내
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1911] leading-tight text-balance">
              자연채광 · 맞통풍을 극대화한 4BAY 판상형과 105㎡ 펜트하우스
            </h2>
          </div>
          <div className="text-sm text-[#66563C] tabular-nums">
            총 873세대 · 전용 84㎡ A·B·C·D·E (870세대) · 전용 105㎡ (3세대)
          </div>
        </div>

        {/* Interactive Type Selector Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#EFE5C9] border border-[#DFC98E]/75 mb-8"
          role="tablist"
          aria-label="세대 타입 선택"
        >
          {FLOOR_PLAN_TYPES.map((typeItem) => {
            const isSelected = typeItem.id === selectedId;
            return (
              <button
                key={typeItem.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(typeItem.id)}
                className={`flex-1 min-w-[100px] py-2.5 px-3 rounded-lg text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                  isSelected
                    ? 'bg-[#FFFDF8] text-[#8E6410] shadow-sm border border-[#D4AF37]/45'
                    : 'text-[#5C4E37] hover:text-[#1E1911] hover:bg-[#F8F1DD]'
                }`}
              >
                <span>{typeItem.name}</span>
                <span className="ml-1.5 text-xs font-normal opacity-75">
                  ({typeItem.units})
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Floor Plan Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Official PDF Blueprint Default + 3D / Interior Switcher */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FFFDF8] border border-[#DFC98E]/75 p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-[#EFE3C4]">
              <div>
                <span className="text-lg font-bold text-[#1E1911] tabular-nums">
                  {activeType.name}
                </span>
                <span className="mx-2 text-[#C8B282]">·</span>
                <span className="text-sm font-medium text-[#8C6715]">
                  {activeType.subLabel}
                </span>
              </div>

              <div className="inline-flex items-center p-1 rounded-lg bg-[#F5ECD4] border border-[#DFC98E]/60">
                <button
                  type="button"
                  onClick={() => setViewMode('blueprint')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'blueprint'
                      ? 'bg-[#FFFDF8] text-[#8E6410] shadow-xs'
                      : 'text-[#66563C] hover:text-[#1E1911]'
                  }`}
                >
                  교육자료 평면도
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('plan3d')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'plan3d'
                      ? 'bg-[#FFFDF8] text-[#8E6410] shadow-xs'
                      : 'text-[#66563C] hover:text-[#1E1911]'
                  }`}
                >
                  3D 아이소
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('interior')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'interior'
                      ? 'bg-[#FFFDF8] text-[#8E6410] shadow-xs'
                      : 'text-[#66563C] hover:text-[#1E1911]'
                  }`}
                >
                  인테리어 실사
                </button>
              </div>
            </div>

            {viewMode === 'blueprint' ? (
              media.blueprint ? (
                <div className="rounded-xl overflow-hidden border border-[#EAE0C4] bg-white p-1.5 sm:p-2">
                  <img
                    src={media.blueprint}
                    alt={`군산 경남아너스빌 디오션 ${activeType.name} 교육자료 공식 평면도 및 KEYMAP`}
                    className="w-full h-auto block"
                  />
                </div>
              ) : (
                <div className="rounded-xl overflow-hidden border border-[#EAE0C4] bg-white">
                  <RealFloorPlanSvg typeId={activeType.id} />
                </div>
              )
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-[#EAE0C4] bg-[#FCF9F0] aspect-[4/3]">
                <img
                  src={viewMode === 'plan3d' ? media.plan3d : media.interior}
                  alt={
                    viewMode === 'plan3d'
                      ? `${activeType.name} 3D 평면 연출`
                      : media.interiorLabel
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E180F]/75 via-[#1E180F]/25 to-transparent px-4 py-3 flex items-center justify-between text-white">
                  <span className="text-xs sm:text-sm font-semibold">
                    {viewMode === 'plan3d'
                      ? `${activeType.name} · ${activeType.subLabel}`
                      : media.interiorLabel}
                  </span>
                  <span className="text-xs font-medium text-[#F5DB94] tabular-nums shrink-0 ml-2">
                    {activeType.units}세대
                  </span>
                </div>
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-[#EFE3C4] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B5B40]">
              <span className="font-semibold text-[#8E6410]">{activeType.rooms}</span>
              <span>* 교육자료 평면도 기준(확장형) · 실제 시공 시 일부 차이가 있을 수 있습니다.</span>
            </div>
          </div>

          {/* Right: Exact Specifications & Highlights from Education Material */}
          <div className="lg:col-span-5 rounded-2xl bg-[#FFFDF8] border border-[#DFC98E]/75 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold tracking-[0.12em] text-[#9E7318] mb-2">
                SPACE SPECIFICATION
              </div>
              <h3 className="text-2xl font-bold text-[#1E1911] mb-3 tabular-nums">
                전용 {activeType.name} ({activeType.units}세대 · {activeType.ratio})
              </h3>
              <p className="text-sm sm:text-[15px] text-[#594D39] leading-relaxed mb-6">
                {activeType.description}
              </p>

              {/* Spec Table */}
              <dl className="divide-y divide-[#EFE3C4] border-y border-[#EFE3C4] text-sm mb-6">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#705F42]">주거전용면적</dt>
                  <dd className="font-semibold text-[#1E1911] tabular-nums">
                    {activeType.exclusiveArea}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#705F42]">공급면적</dt>
                  <dd className="font-semibold text-[#1E1911] tabular-nums">
                    {activeType.supplyArea}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#705F42]">계약면적 / 전용률</dt>
                  <dd className="font-semibold text-[#1E1911] tabular-nums text-right">
                    {activeType.contractArea} · {activeType.exclusiveRate}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#705F42]">평면 구조</dt>
                  <dd className="font-semibold text-[#1E1911] text-right">
                    {activeType.structure}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#705F42]">해당 동(KEYMAP)</dt>
                  <dd className="font-semibold text-[#8E6410] text-right tabular-nums">
                    {activeType.dongs}
                  </dd>
                </div>
              </dl>

              {/* Key Highlights */}
              <ul className="space-y-2.5 mb-6">
                {activeType.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm text-[#3B3121]">
                    <Check className="w-4 h-4 text-[#A97C1B] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectTypeForVisit(activeType.name)}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold text-white gold-btn-gradient shadow-sm transition-all cursor-pointer whitespace-nowrap"
            >
              <span>{activeType.name} 타입 실물하우스 방문예약</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
