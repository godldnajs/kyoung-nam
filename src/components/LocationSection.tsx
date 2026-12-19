import {useState} from 'react';
import {Mountain, MapPin} from 'lucide-react';
import {IMAGES, LOCATION_AXES} from '../data/apartmentData';

export function LocationSection() {
  const [mapMode, setMapMode] = useState<'page23' | 'aerial'>('page23');

  return (
    <section
      id="location"
      className="py-20 lg:py-28 bg-[#FAF5E7] border-b border-[#EADCB8]/70"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#9E7318] mb-2.5">
              02. 광역위치도 &amp; 입지환경
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1911] leading-tight text-balance">
              남동으로는 토성산·매미산 그린뷰,
              <br className="hidden sm:block" /> 남서로는 디오션 시티뷰 조망권
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#594D39]">
              전방 1km 이내 10층 이상 건축물 無로 탁 트인 개방감과 1km 이내 완성된 디오션시티·행정타운 인프라를 누립니다.
            </p>
          </div>
          <div className="text-sm text-[#66563C] flex items-center gap-2 shrink-0">
            <MapPin className="w-4 h-4 text-[#A97C1B]" />
            <span>전북 군산시 조촌동 739-70번지 일원</span>
          </div>
        </div>

        {/* Location Map Container (Matches Education Material Page 23 + Aerial Toggle) */}
        <div className="rounded-2xl bg-[#FFFDF8] border border-[#DFC98E]/75 p-4 sm:p-6 shadow-sm mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#EFE3C4]">
            <div>
              <h3 className="text-lg font-bold text-[#1E1911]">
                군산 경남아너스빌 디오션 광역위치도 · 세부입지
              </h3>
              <p className="text-xs text-[#705F42] mt-0.5">
                롯데몰 350m(도보 7분) · 경포초(도보 10분) · 시청·법원·전북대병원(예정) 1.8km(자차 10분 이내)
              </p>
            </div>

            <div className="inline-flex items-center p-1 rounded-lg bg-[#F5ECD4] border border-[#DFC98E]/60">
              <button
                type="button"
                onClick={() => setMapMode('page23')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mapMode === 'page23'
                    ? 'bg-[#FFFDF8] text-[#8E6410] shadow-xs'
                    : 'text-[#66563C] hover:text-[#1E1911]'
                }`}
              >
                광역위치도 (세부입지)
              </button>
              <button
                type="button"
                onClick={() => setMapMode('aerial')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mapMode === 'aerial'
                    ? 'bg-[#FFFDF8] text-[#8E6410] shadow-xs'
                    : 'text-[#66563C] hover:text-[#1E1911]'
                }`}
              >
                항공 조감 실사
              </button>
            </div>
          </div>

          {mapMode === 'page23' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left: Official Education Material Page 23 Geographic Map */}
              <div className="lg:col-span-8 rounded-xl overflow-hidden border border-[#E5D5AE] bg-white">
                <img
                  src={IMAGES.pdfLocationMap}
                  alt="군산 경남아너스빌 디오션 교육자료 23페이지 광역위치도 및 세부입지"
                  className="w-full h-full object-contain block"
                />
              </div>

              {/* Right: Official Education Material Page 23 Real Aerial Photo Callouts (1, 2, 3) */}
              <div className="lg:col-span-4 rounded-xl overflow-hidden border border-[#E5D5AE] bg-white">
                <img
                  src={IMAGES.pdfLocationPhotos}
                  alt="롯데몰 도보 7분, 들꽃어린이도서관, 군산시청 및 전북대학교병원(예정) 자차 10분 이내 항공 실사"
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          ) : (
            <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[#E5D5AE] bg-[#EAE2CD]">
              <img
                src={IMAGES.aerialLocation}
                alt="군산 경남아너스빌 디오션 조촌동 항공 실사 전경"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E180F]/75 to-transparent p-5 text-white">
                <div className="text-sm sm:text-base font-bold">
                  군산 경남아너스빌 디오션 · 조촌동 디오션시티 &amp; 매미산 항공 전경
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4 Location Axes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {LOCATION_AXES.map((axis, idx) => (
            <div
              key={axis.category}
              className="rounded-2xl bg-[#FFFDF8] border border-[#DFC98E]/65 p-6 flex flex-col"
            >
              <div className="text-xs font-semibold text-[#9E7318] mb-1.5 tabular-nums">
                0{idx + 1}. {axis.category}
              </div>
              <h3 className="text-base font-bold text-[#1E1911] leading-snug mb-3">
                {axis.title}
              </h3>
              <ul className="space-y-2 text-sm text-[#594D39] mt-auto">
                {axis.points.map((pt) => (
                  <li key={pt} className="leading-relaxed">
                    · {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Maemisan (메미산) Scenery Showcase */}
        <div className="rounded-2xl overflow-hidden border border-[#DFC98E]/75 bg-[#FFFDF8] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[360px] bg-[#E8E2CE]">
            <img
              src={IMAGES.maemisan}
              alt="군산 경남아너스빌 디오션 인접 매미산(메미산) 숲길과 사계절 풍경"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center bg-gradient-to-br from-[#FFFDF8] to-[#F8F0DA]">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#8E6410] mb-3">
              <Mountain className="w-4 h-4" />
              <span>MAEMISAN GREEN VIEW</span>
            </div>
            <h3 className="text-2xl sm:text-[28px] font-bold text-[#1E1911] leading-snug text-balance">
              단지 곁에서 만나는
              <br /> 매미산의 사계절 숲세권 풍경
            </h3>
            <p className="mt-4 text-sm sm:text-base text-[#594D39] leading-relaxed">
              도심의 편리한 인프라를 누리면서도 발걸음을 옮기면 곧바로 이어지는 매미산과 장군봉의 울창한 숲길.
              아침 햇살과 맑은 숲 공기가 일상의 여유를 더하는 건강한 그린 라이프를 선사합니다.
            </p>
            <div className="mt-6 pt-5 border-t border-[#E6D6AE] grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-xs text-[#705F42]">인접 자연환경</div>
                <div className="font-semibold text-[#1E1911] mt-0.5">매미산 · 장군봉 · 토성산</div>
              </div>
              <div>
                <div className="text-xs text-[#705F42]">단지 내 연계</div>
                <div className="font-semibold text-[#1E1911] mt-0.5">지상 공원형 산책 동선</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
