import {Building2} from 'lucide-react';
import {IMAGES, PROJECT_SPECS} from '../data/apartmentData';

export function ProjectOverviewSection() {
  return (
    <section
      id="overview"
      className="py-20 lg:py-28 bg-[#FFFDF8] border-b border-[#EADCB8]/70"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#9E7318] mb-2.5">
            01. 사업개요
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1911] leading-tight text-balance">
            조촌동 디오션의 완성된 인프라 위,
            <br className="hidden sm:block" /> 873세대 즉시입주 랜드마크
          </h2>
          <p className="mt-4 text-base text-[#594D39] leading-relaxed">
            전북특별자치도 군산시 조촌동 일원에 자리한 군산 경남아너스빌 디오션은
            지하 5층부터 지상 최고 29층, 총 11개 동 규모로 조성된 프리미엄 주거 단지입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Interior Showcase Image */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[320px] rounded-2xl overflow-hidden border border-[#DFC98E]/60 bg-[#F4EAD2]">
              <img
                src={IMAGES.interior}
                alt="군산 경남아너스빌 디오션 4.8m 광폭 거실 인테리어"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E180F]/75 via-[#1E180F]/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-white">
                <div className="text-xs tracking-[0.14em] text-[#F2D58A] font-medium mb-1.5">
                  INTERIOR DESIGN
                </div>
                <div className="text-xl font-bold">
                  약 4.8m 광폭 거실 · 4Bay 판상형 특화 설계
                </div>
                <p className="mt-1 text-sm text-[#F5EDE0]/90">
                  채광과 통풍을 극대화한 남향 위주 배치와 넉넉한 팬트리·드레스룸 수납
                </p>
              </div>
              <div className="sr-only">
                <Building2 className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Right: Structured Specifications Table */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl bg-[#FAF4E4]/75 border border-[#DFC98E]/65 p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between pb-4 mb-2 border-b border-[#DFC98E]/60">
                <h3 className="text-lg font-bold text-[#231D14]">단지 기본 정보</h3>
                <span className="text-xs font-semibold text-[#966C15]">준공 완료 · 즉시입주</span>
              </div>
              <dl className="divide-y divide-[#E7D8B1]">
                {PROJECT_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 grid grid-cols-12 gap-3 items-baseline"
                  >
                    <dt className="col-span-4 sm:col-span-3 text-sm font-medium text-[#705F42]">
                      {spec.label}
                    </dt>
                    <dd className="col-span-8 sm:col-span-9 text-sm sm:text-[15px] font-semibold text-[#1E1911] tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 pt-5 border-t border-[#DFC98E]/60 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xs text-[#705F42] mb-1">총 세대수</div>
                <div className="text-xl sm:text-2xl font-bold text-[#966C15] tabular-nums">
                  873세대
                </div>
              </div>
              <div className="border-x border-[#E7D8B1]">
                <div className="text-xs text-[#705F42] mb-1">최고 층수</div>
                <div className="text-xl sm:text-2xl font-bold text-[#966C15] tabular-nums">
                  지상 29층
                </div>
              </div>
              <div>
                <div className="text-xs text-[#705F42] mb-1">세대당 주차</div>
                <div className="text-xl sm:text-2xl font-bold text-[#966C15] tabular-nums">
                  1.4대
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
