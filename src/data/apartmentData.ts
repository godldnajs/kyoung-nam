export const IMAGES = {
  hero: '/src/assets/images/hero_honorsville_golden_1797478319725.jpg',
  maemisan: '/src/assets/images/maemisan_scenery_view_1797478322590.jpg',
  interior: '/src/assets/images/interior_living_gold_1797478322209.jpg',
  interiorKitchen: '/src/assets/images/interior_kitchen_master_gold_1797564018601.jpg',
  penthouse: '/src/assets/images/penthouse_terrace_gold_1797478323986.jpg',
  aerialLocation: '/src/assets/images/aerial_location_gunsan_1797564016295.jpg',
  aerialSitePlan: '/src/assets/images/siteplan_korean_11dong_1797564602343.jpg',
  floorplan3d84a: '/src/assets/images/floorplan_3d_84a_1797564016350.jpg',
  floorplan3d84b: '/src/assets/images/floorplan_3d_84b_real_1797564601337.jpg',
  floorplan3d84c: '/src/assets/images/floorplan_3d_84c_real_1797564601295.jpg',
  floorplan3d84d: '/src/assets/images/floorplan_3d_84_tower_1797564018033.jpg',
  floorplan3d84e: '/src/assets/images/floorplan_3d_84e_real_1797564603101.jpg',
  floorplan3d105Pent: '/src/assets/images/floorplan_3d_105_pent_1797564017718.jpg',
  pdfSitePlan: '/assets/pdf/siteplan_page11.jpg',
  pdfAerial: '/assets/pdf/aerial_page10.jpg',
  pdfLocationMap: '/assets/pdf/location_map_page23.jpg',
  pdfLocationPhotos: '/assets/pdf/location_photos_page23.jpg',
  pdfFloor84a: '/assets/pdf/floorplan_84a.jpg',
  pdfFloor84b: '/assets/pdf/floorplan_84b.jpg',
  pdfFloor84c: '/assets/pdf/floorplan_84c.jpg',
  pdfFloor84d: '/assets/pdf/floorplan_84d.jpg',
  pdfFloor84e: '/assets/pdf/floorplan_84e.jpg',
} as const;

export const CONTACT_PHONE = '1555-5336';

export interface BenefitItem {
  title: string;
  emphasis: string;
  detail: string;
}

export const SPECIAL_BENEFITS: BenefitItem[] = [
  {
    title: '입주지원금 지급',
    emphasis: '2,000만원',
    detail: '실입주 부담을 낮추는 파격 입주지원금 혜택',
  },
  {
    title: '잔금유예 혜택',
    emphasis: '6개월 유예',
    detail: '자금 계획을 여유롭게 세울 수 있는 잔금 유예 지원',
  },
  {
    title: '취득세 감면',
    emphasis: '50% 감면',
    detail: '세제 지원 혜택으로 초기 취득 비용 절감',
  },
  {
    title: '주택수 산정',
    emphasis: '주택수 미포함',
    detail: '세제·청약 부담을 덜어주는 비규제 실거주 메리트',
  },
  {
    title: '입주 안내',
    emphasis: '즉시입주 아파트',
    detail: '준공 완료 단지로 계약 후 바로 입주 가능',
  },
  {
    title: '입주잔금 지원',
    emphasis: '최대 1억 2년 무이자',
    detail: '입주잔금 최대 1억원까지 2년 무이자 지원 혜택',
  },
];

export interface OverviewSpec {
  label: string;
  value: string;
}

export const PROJECT_SPECS: OverviewSpec[] = [
  {label: '단지명', value: '군산 경남아너스빌 디오션'},
  {label: '사업지 위치', value: '전북 군산시 조촌동 739-70번지 일원'},
  {label: '건축규모', value: '지하 5층, 지상 13~29층 · 11개 동 · 공동주택 873세대'},
  {label: '대지면적', value: '40,397.30㎡ (12,220.18평)'},
  {label: '건폐율 / 용적률', value: '30.13% / 249.57%'},
  {label: '주차대수', value: '1,244대 (세대당 1.4대)'},
  {label: '시행 · 시공', value: 'SM경남기업'},
  {label: '입주안내', value: '즉시입주 가능 (대표문의 1555-5336)'},
];

export interface LocationAxis {
  category: string;
  title: string;
  points: string[];
}

export const LOCATION_AXES: LocationAxis[] = [
  {
    category: '생활 · 상권',
    title: '롯데몰 350m(도보 7분), 디오션시티 핵심상권',
    points: [
      '롯데몰 군산점 350m 도보 7분 · 이마트 · 동군산병원 인접',
      '단지 바로 옆 조촌동 행정복지센터(예정) · 먹자골목',
      '군산시청 · 검찰청 · 지방법원 1.8km 자차 10분 이내',
    ],
  },
  {
    category: '의료 · 행정',
    title: '전북대학교병원(2027년 10월 예정) 등 완성된 인프라',
    points: [
      '군산 전북대학교병원(2027년 10월 예정) 자차 10분 이내',
      '전주지방검찰청 군산지청 · 전주지방법원 군산지원 근거리',
      '월명종합경기장 · 군산교육지원청 · 교육문화회관 인접',
    ],
  },
  {
    category: '교육 환경',
    title: '군산 경포초 도보 10분 · 제일중·고 도보 통학권',
    points: [
      '군산 경포초등학교 645m 도보 10분 배정 통학권',
      '군산 제일중(693m) · 제일고(689m) 도보 13~15분',
      '디오션시티 상권 내 사교육 시설 및 들꽃어린이도서관 인접',
    ],
  },
  {
    category: '조망 · 자연',
    title: '남동 토성산·매미산 그린뷰 · 남서 시티뷰 조망권',
    points: [
      '전방 1km 이내 10층 이상 건축물 無로 탁 트인 개방감',
      '단지 동쪽 완충녹지 및 매미산(51m) · 장군봉(85.5m) 인접',
      '남동 토성산(74.7m) 그린뷰와 남서 도심 시티뷰 동시 확보',
    ],
  },
];

export interface FloorPlanType {
  id: '84A' | '84B' | '84C' | '84D' | '84E' | '105';
  name: string;
  subLabel: string;
  units: number;
  ratio: string;
  exclusiveArea: string;
  supplyArea: string;
  contractArea: string;
  exclusiveRate: string;
  structure: string;
  dongs: string;
  rooms: string;
  highlights: string[];
  description: string;
}

export const FLOOR_PLAN_TYPES: FloorPlanType[] = [
  {
    id: '84A',
    name: '84㎡ A',
    subLabel: '주력 4BAY 판상형 맞통풍',
    units: 625,
    ratio: '71.6%',
    exclusiveArea: '84.9393㎡ (25.69평)',
    supplyArea: '113.2912㎡ (34.27평)',
    contractArea: '173.1351㎡ (52.37평)',
    exclusiveRate: '75.0%',
    structure: '4BAY 남향위주 배치 · 맞통풍 판상형',
    dongs: '101동 ~ 111동 전 동 배치',
    rooms: '침실1(안방) · 거실 · 침실2 · 침실3 · 주방 · 드레스룸 · 팬트리 · 현관창고 · 욕실2 · 발코니1·2',
    highlights: [
      '전면 4BAY(침실1·거실·침실2·침실3) 일자 배치 및 거실-주방 맞통풍 구조',
      '안방 드레스룸·부부욕실과 현관 측 팬트리·현관창고로 수납 극대화',
      '실외기실(하향식피난구) 및 발코니1·2 분리 배치로 실사용 면적 확보',
    ],
    description:
      '총 873세대 중 625세대(71.6%)를 차지하는 대표 주력 4BAY 판상형 평면입니다. 전면 4실 남향 위주 배치와 거실-주방 맞통풍, 알찬 팬트리·드레스룸 구성이 특징입니다.',
  },
  {
    id: '84B',
    name: '84㎡ B',
    subLabel: '4BAY 판상형 맞통풍 (좌·우 반전형)',
    units: 70,
    ratio: '8.0%',
    exclusiveArea: '84.9508㎡ (25.69평)',
    supplyArea: '113.4929㎡ (34.33평)',
    contractArea: '173.3449㎡ (52.43평)',
    exclusiveRate: '74.9%',
    structure: '4BAY 남향위주 배치 · 좌측 현관 맞통풍 판상형',
    dongs: '102동 · 103동 · 107동 배치',
    rooms: '침실3 · 침실2 · 거실 · 침실1(안방) · 주방 · 팬트리 · 현관창고 · 드레스룸 · 욕실2 · 발코니1·2',
    highlights: [
      '좌측 현관 진입 후 침실3·2와 안방(우측)이 깔끔하게 구분되는 4BAY 판상형',
      '주방과 거실 직선 맞통풍 및 안방 발코니2·드레스룸 연계 동선',
      '현관창고·가족욕실·주방 팬트리가 현관 동선에 맞춰 실용 배치',
    ],
    description:
      '102동·103동·107동에 총 70세대가 배치된 4BAY 판상형으로, 좌측 현관에서 진입하여 우측 안방 존으로 이어지는 맞통풍 구조입니다.',
  },
  {
    id: '84C',
    name: '84㎡ C',
    subLabel: '4BAY 판상형 · 후면 대피공간 특화',
    units: 41,
    ratio: '4.7%',
    exclusiveArea: '84.9547㎡ (25.69평)',
    supplyArea: '112.8616㎡ (34.14평)',
    contractArea: '172.7164㎡ (52.24평)',
    exclusiveRate: '75.3%',
    structure: '4BAY 판상형 맞통풍 · 전용률 75.3%',
    dongs: '101동 · 111동 배치',
    rooms: '침실1 · 거실 · 침실2 · 침실3 · 주방 · 대피공간(하향식피난구) · 팬트리 · 현관창고 · 욕실2',
    highlights: [
      '84㎡ 타입 중 가장 높은 전용률(75.3%)을 갖춘 알찬 4BAY 판상형',
      '후면 팬트리 상부에 별도 대피공간(하향식피난구)을 배치한 안전 특화 구조',
      '주방-거실 맞통풍과 안방 드레스룸·발코니2 실용 구성',
    ],
    description:
      '101동과 111동에 41세대가 공급된 4BAY 판상형으로, 75.3%의 높은 전용률과 후면 별도 대피공간(하향식피난구) 배치가 돋보이는 평면입니다.',
  },
  {
    id: '84D',
    name: '84㎡ D',
    subLabel: '4BAY 판상형 · 와이드 주방 & 최대 공급면적',
    units: 56,
    ratio: '6.4%',
    exclusiveArea: '84.9758㎡ (25.70평)',
    supplyArea: '115.1326㎡ (34.82평)',
    contractArea: '175.0022㎡ (52.93평)',
    exclusiveRate: '73.8%',
    structure: '4BAY 판상형 맞통풍 · 확장형 와이드 주방',
    dongs: '105동 · 109동 배치',
    rooms: '침실1 · 거실 · 침실2 · 침실3 · 와이드 주방 · 팬트리 · 현관창고 · 드레스룸 · 발코니1·2',
    highlights: [
      '84㎡ 타입 중 가장 넓은 공급면적(115.1326㎡ / 34.82평) 적용',
      '후면으로 깊게 확장된 와이드 주방과 세로형 발코니2·드레스룸 구성',
      '주방과 현관 사이 팬트리 및 우측 현관창고·가족욕실 동선 분리',
    ],
    description:
      '105동과 109동에 총 56세대가 배치된 4BAY 판상형으로, 84㎡ 중 가장 넓은 공급면적과 깊고 여유로운 주방·발코니2 공간이 강점입니다.',
  },
  {
    id: '84E',
    name: '84㎡ E',
    subLabel: '4BAY 판상형 · 좌측 가족욕실 & 현관창고',
    units: 78,
    ratio: '8.9%',
    exclusiveArea: '84.9182㎡ (25.68평)',
    supplyArea: '113.2591㎡ (34.26평)',
    contractArea: '173.0882㎡ (52.35평)',
    exclusiveRate: '75.0%',
    structure: '4BAY 남향위주 배치 · 좌측 현관 맞통풍 판상형',
    dongs: '102동 · 103동 · 106동 배치',
    rooms: '침실3 · 침실2 · 거실 · 침실1 · 주방 · 가족욕실 · 현관 · 현관창고 · 팬트리 · 드레스룸',
    highlights: [
      '좌측 최외곽 가족욕실 배치로 침실3·2와 자연스럽게 연결되는 생활 동선',
      '현관 진입 직후 현관창고와 대형 팬트리가 나란히 이어지는 수납 특화',
      '우측 안방(침실1)·부부욕실·발코니2·드레스룸의 독립적 마스터 존',
    ],
    description:
      '102동·103동·106동에 총 78세대가 배치된 4BAY 판상형으로, 좌측 가족욕실과 현관-창고-팬트리의 직관적인 수납 배치가 특징입니다.',
  },
  {
    id: '105',
    name: '105㎡',
    subLabel: '최상층 희소 · 3세대 스카이 펜트하우스',
    units: 3,
    ratio: '0.3%',
    exclusiveArea: '105.7503㎡ (31.99평)',
    supplyArea: '145.1316㎡ (43.90평)',
    contractArea: '최상층 펜트하우스',
    exclusiveRate: '72.9%',
    structure: '최상층 4룸 · 전용 옥외 테라스 펜트하우스',
    dongs: '105동 등 최상층 3세대',
    rooms: '침실1(안방) · 거실 · 침실2 · 침실3 · 침실4/알파룸 · 주방/식당 · 대형 드레스룸 · 전용 테라스',
    highlights: [
      '총 873세대 중 단 3세대(0.3%)만 공급되는 최상층 희소 펜트하우스',
      '전용 105.7503㎡(공급 43.90평)의 넉넉한 4룸 및 광폭 거실·다이닝',
      '프라이빗 전용 테라스에서 누리는 매미산·디오션시티 파노라마 조망',
    ],
    description:
      '군산 경남아너스빌 디오션 최상층에 단 3세대만 공급되는 프리미엄 펜트하우스로, 넓은 실내 공간과 전용 옥외 테라스를 함께 누릴 수 있습니다.',
  },
];
