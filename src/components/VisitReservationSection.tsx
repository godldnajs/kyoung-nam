import {useState, useEffect, type FormEvent} from 'react';
import {Calendar, Clock, Phone, CheckCircle2, User, ShieldCheck} from 'lucide-react';
import {CONTACT_PHONE, FLOOR_PLAN_TYPES} from '../data/apartmentData';

export interface ReservationRecord {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  interestType: string;
  createdAt: string;
}

interface VisitReservationSectionProps {
  preselectedType: string;
}

const TIME_SLOTS = ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

function formatKoreanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function VisitReservationSection({preselectedType}: VisitReservationSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [visitDate, setVisitDate] = useState(getTodayDateString());
  const [visitTime, setVisitTime] = useState('14:00');
  const [interestType, setInterestType] = useState(preselectedType || '84㎡ A');
  const [agreed, setAgreed] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<ReservationRecord | null>(null);

  useEffect(() => {
    if (preselectedType) {
      setInterestType(preselectedType);
    }
  }, [preselectedType]);

  const encodeFormData = (data: Record<string, string>) =>
    Object.entries(data)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
      .join('&');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');

    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('성함을 2자 이상 정확히 입력해 주세요.');
      return;
    }
    if (digits.length < 10 || digits.length > 11 || !digits.startsWith('01')) {
      setErrorMsg('올바른 휴대폰 번호(예: 010-1234-5678)를 입력해 주세요.');
      return;
    }
    if (!visitDate) {
      setErrorMsg('방문 희망 날짜를 선택해 주세요.');
      return;
    }
    if (!visitTime) {
      setErrorMsg('방문 희망 시간을 선택해 주세요.');
      return;
    }
    if (!agreed) {
      setErrorMsg('개인정보 수집 및 이용에 동의해 주셔야 방문예약이 가능합니다.');
      return;
    }

    const formattedPhone = formatKoreanPhone(digits);
    const createdAt = new Date().toLocaleString('ko-KR');
    const reservationId = `RES-${Date.now().toString().slice(-6)}`;
    const formElement = e.currentTarget;
    const botField =
      (formElement.elements.namedItem('bot-field') as HTMLInputElement | null)?.value ?? '';

    const record: ReservationRecord = {
      id: reservationId,
      name: trimmedName,
      phone: formattedPhone,
      date: visitDate,
      time: visitTime,
      interestType,
      createdAt,
    };

    setIsSubmitting(true);
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: encodeFormData({
          'form-name': 'visit-reservation',
          subject: `[군산 경남아너스빌 디오션] 방문예약 등록 - ${trimmedName}`,
          ...(botField ? {'bot-field': botField} : {}),
          name: trimmedName,
          phone: formattedPhone,
          visitDate,
          visitTime,
          interestType,
          privacyAgreed: agreed ? '동의함' : '미동의',
          reservationId,
          submittedAt: createdAt,
        }),
      });

      if (!response.ok) {
        throw new Error(`Form submission failed (${response.status})`);
      }

      try {
        const prevRaw = localStorage.getItem('honorsville_reservations');
        const prev: ReservationRecord[] = prevRaw ? JSON.parse(prevRaw) : [];
        localStorage.setItem('honorsville_reservations', JSON.stringify([record, ...prev].slice(0, 10)));
      } catch {
        // Ignore storage errors in restricted modes
      }

      setSubmittedRecord(record);
    } catch {
      setErrorMsg(
        `일시적인 오류로 접수에 실패했습니다. 잠시 후 다시 시도하거나 대표번호(${CONTACT_PHONE})로 문의해 주세요.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setName('');
    setPhone('');
    setAgreed(false);
    setErrorMsg('');
  };

  return (
    <section
      id="reservation"
      className="py-20 lg:py-28 bg-[#FFFDF8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Guidance & Direct Phone */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#9E7318] mb-2.5">
              05. 방문예약 · 관심고객등록
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1911] leading-tight text-balance">
              실물하우스 관람 및
              <br /> 1:1 맞춤 분양 상담 예약
            </h2>
            <p className="mt-4 text-base text-[#594D39] leading-relaxed">
              방문 희망 날짜와 시간을 예약하시면 대기 없이 전문 상담사의 안내와 함께
              세대 관람 및 입주 혜택 조건을 자세히 안내받으실 수 있습니다.
            </p>

            {/* Consultation Card */}
            <div className="mt-8 rounded-2xl gold-shimmer-surface border border-[#D4AF37]/50 p-6 sm:p-7">
              <div className="text-xs font-semibold tracking-[0.12em] text-[#8E6410] mb-1.5">
                대표 상담문의
              </div>
              <a
                href={`tel:${CONTACT_PHONE}`}
                className="inline-flex items-center gap-2.5 text-3xl font-bold text-[#7C5409] hover:text-[#5F3F04] transition-colors tabular-nums"
              >
                <Phone className="w-6 h-6" />
                <span>{CONTACT_PHONE}</span>
              </a>
              <p className="mt-2 text-sm text-[#5C4E37]">
                연중무휴 10:00 ~ 18:00 · 즉시입주 세대 및 특별 혜택 문의
              </p>

              <div className="mt-5 pt-5 border-t border-[#DFC98E]/70 space-y-2 text-sm text-[#3E3321]">
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5D40] shrink-0">입주지원금</span>
                  <span className="font-bold text-[#8E6410] tabular-nums text-right">2,000만원</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5D40] shrink-0">발코니 확장비</span>
                  <span className="font-bold text-[#8E6410] text-right">일부세대 무상</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5D40] shrink-0">잔금 조건</span>
                  <span className="font-bold text-[#8E6410] tabular-nums text-right">잔금유예 6개월</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5D40] shrink-0">입주잔금</span>
                  <span className="font-bold text-[#8E6410] tabular-nums text-right">
                    최대 1억 2년 무이자 지원
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5D40] shrink-0">세제 혜택</span>
                  <span className="font-bold text-[#8E6410] tabular-nums text-right">
                    취득세 50% 감면 · 주택수 미포함
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Registration Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#FAF5E7]/75 border border-[#DFC98E]/75 p-6 sm:p-9">
              {submittedRecord ? (
                <div className="py-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#EFE0B8] flex items-center justify-center text-[#8E6410]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1E1911]">
                    방문예약이 정상 접수되었습니다
                  </h3>
                  <p className="mt-2 text-sm text-[#594D39]">
                    입력하신 연락처로 담당 상담사가 순차적으로 확인 안내를 드립니다.
                  </p>

                  <div className="mt-6 max-w-md mx-auto rounded-xl bg-[#FFFDF8] border border-[#DFC98E] p-5 text-left text-sm space-y-2.5">
                    <div className="flex justify-between">
                      <span className="text-[#705F42]">접수번호</span>
                      <span className="font-semibold text-[#8E6410] tabular-nums">
                        {submittedRecord.id}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#705F42]">예약자 성함</span>
                      <span className="font-semibold text-[#1E1911]">{submittedRecord.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#705F42]">휴대폰번호</span>
                      <span className="font-semibold text-[#1E1911] tabular-nums">
                        {submittedRecord.phone}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#705F42]">방문 희망 일시</span>
                      <span className="font-semibold text-[#1E1911] tabular-nums">
                        {submittedRecord.date} · {submittedRecord.time}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#705F42]">관심 타입</span>
                      <span className="font-semibold text-[#1E1911]">
                        {submittedRecord.interestType}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center py-2.5 px-6 rounded-xl text-sm font-semibold text-[#7E5912] bg-[#F3E7C4] hover:bg-[#EAD9A7] border border-[#D4AF37]/40 transition-colors cursor-pointer"
                  >
                    추가 예약 등록하기
                  </button>
                </div>
              ) : (
                <form
                  name="visit-reservation"
                  method="POST"
                  action="/"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                >
                  <input type="hidden" name="form-name" value="visit-reservation" />
                  <input
                    type="hidden"
                    name="subject"
                    value="[군산 경남아너스빌 디오션] 방문예약·관심고객 등록"
                  />
                  <input type="hidden" name="visitTime" value={visitTime} />
                  <p className="hidden" aria-hidden="true">
                    <label>
                      자동입력 방지:{' '}
                      <input
                        name="bot-field"
                        tabIndex={-1}
                        autoComplete="off"
                        data-lpignore="true"
                        data-1p-ignore="true"
                      />
                    </label>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* 이름 */}
                    <div>
                      <label
                        htmlFor="visitor-name"
                        className="block text-sm font-semibold text-[#231D14] mb-2"
                      >
                        이름 <span className="text-[#A97C1B]">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#967844] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="visitor-name"
                          name="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="성함을 입력해 주세요"
                          required
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#D9C48E] text-sm text-[#1E1911] placeholder:text-[#A49374] focus:outline-none focus:border-[#A97C1B] focus:ring-2 focus:ring-[#D4AF37]/25"
                        />
                      </div>
                    </div>

                    {/* 휴대폰번호 */}
                    <div>
                      <label
                        htmlFor="visitor-phone"
                        className="block text-sm font-semibold text-[#231D14] mb-2"
                      >
                        휴대폰번호 <span className="text-[#A97C1B]">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#967844] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="visitor-phone"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          value={phone}
                          onChange={(e) => setPhone(formatKoreanPhone(e.target.value))}
                          placeholder="010-0000-0000"
                          required
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#D9C48E] text-sm text-[#1E1911] placeholder:text-[#A49374] focus:outline-none focus:border-[#A97C1B] focus:ring-2 focus:ring-[#D4AF37]/25 tabular-nums"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* 방문 희망 날짜 */}
                    <div>
                      <label
                        htmlFor="visit-date"
                        className="block text-sm font-semibold text-[#231D14] mb-2"
                      >
                        방문 희망 날짜 <span className="text-[#A97C1B]">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-[#967844] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="visit-date"
                          name="visitDate"
                          type="date"
                          min={getTodayDateString()}
                          value={visitDate}
                          onChange={(e) => setVisitDate(e.target.value)}
                          required
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#D9C48E] text-sm text-[#1E1911] focus:outline-none focus:border-[#A97C1B] focus:ring-2 focus:ring-[#D4AF37]/25 tabular-nums"
                        />
                      </div>
                    </div>

                    {/* 관심 타입 */}
                    <div>
                      <label
                        htmlFor="interest-type"
                        className="block text-sm font-semibold text-[#231D14] mb-2"
                      >
                        관심 주택형
                      </label>
                      <select
                        id="interest-type"
                        name="interestType"
                        value={interestType}
                        onChange={(e) => setInterestType(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#D9C48E] text-sm text-[#1E1911] focus:outline-none focus:border-[#A97C1B] focus:ring-2 focus:ring-[#D4AF37]/25"
                      >
                        {FLOOR_PLAN_TYPES.map((t) => (
                          <option key={t.id} value={t.name}>
                            {t.name} ({t.subLabel})
                          </option>
                        ))}
                        <option value="상담 후 결정">상담 후 결정</option>
                      </select>
                    </div>
                  </div>

                  {/* 방문 희망 시간 */}
                  <div>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-[#231D14] mb-2">
                      <Clock className="w-4 h-4 text-[#967844]" />
                      <span>
                        방문 희망 시간 <span className="text-[#A97C1B]">*</span>
                      </span>
                    </span>
                    <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const active = visitTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setVisitTime(slot)}
                            className={`py-2.5 px-2 rounded-lg text-sm font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[#A97C1B] text-white shadow-xs'
                                : 'bg-[#FFFDF8] text-[#4E422E] border border-[#DFC98E] hover:bg-[#F5EBD1]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 개인정보 수집 및 이용 동의 */}
                  <div className="rounded-xl bg-[#FFFDF8] border border-[#DFC98E] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#705F42] mb-2">
                      <ShieldCheck className="w-4 h-4 text-[#A97C1B]" />
                      <span>개인정보 수집 및 이용 안내</span>
                    </div>
                    <div className="text-xs text-[#6B5D45] leading-relaxed max-h-24 overflow-y-auto pr-1 space-y-1">
                      <p>
                        1. 수집 항목: 성함, 휴대폰번호, 방문 희망 날짜 및 시간, 관심 주택형
                      </p>
                      <p>
                        2. 수집 및 이용 목적: 군산 경남아너스빌 디오션 방문예약 확인, 분양 및 입주 상담 안내
                      </p>
                      <p>
                        3. 보유 및 이용 기간: 분양 완료 또는 동의 철회 요청 시까지 (관계 법령에 따른 보존 기간 준수)
                      </p>
                    </div>
                    <label className="mt-3 pt-3 border-t border-[#EFE3C4] flex items-center gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        name="privacyAgreed"
                        value="동의함"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#A97C1B] cursor-pointer"
                      />
                      <span className="text-sm font-semibold text-[#1E1911]">
                        개인정보 수집 및 이용에 동의합니다. <span className="text-[#A97C1B]">(필수)</span>
                      </span>
                    </label>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#FDF0EC] border border-[#D9826C] px-4 py-3 text-sm font-medium text-[#9B2C1A]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-xl text-base font-bold text-white gold-btn-gradient shadow-sm transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? '접수 중...' : '방문예약 등록하기'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
