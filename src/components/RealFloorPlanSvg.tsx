import type {FloorPlanType} from '../data/apartmentData';

interface RealFloorPlanSvgProps {
  typeId: FloorPlanType['id'];
}

export function RealFloorPlanSvg({typeId}: RealFloorPlanSvgProps) {
  // Common architectural wall/floor styling matching Education Material Pages 12-16
  if (typeId === '105') {
    return (
      <svg
        viewBox="0 0 780 510"
        className="w-full h-auto block"
        role="img"
        aria-label="105㎡ 최상층 펜트하우스 실제 평면 구조도"
      >
        <rect width="780" height="510" fill="#FFFFFF" />
        {/* Wrap-around Terrace */}
        <path
          d="M 55 45 L 725 45 L 725 350 L 635 350 L 635 128 L 55 128 Z"
          fill="#EFE5C7"
          stroke="#C59D45"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <text x="345" y="92" textAnchor="middle" fill="#7D5810" fontSize="14" fontWeight="700">
          전용 옥외 테라스 공간
        </text>
        <text
          x="680"
          y="240"
          textAnchor="middle"
          fill="#7D5810"
          fontSize="12"
          fontWeight="700"
          transform="rotate(90 680 240)"
        >
          테라스 조망
        </text>

        {/* Interior Rooms */}
        <g stroke="#1E1911" strokeWidth="5" fill="#EDE0C9">
          <rect x="55" y="128" width="135" height="150" />
          <rect x="190" y="128" width="125" height="150" />
          <rect x="315" y="128" width="185" height="180" />
          <rect x="500" y="128" width="135" height="185" />
          <rect x="315" y="308" width="185" height="135" />
          <rect x="55" y="278" width="135" height="165" />
          <rect x="190" y="278" width="125" height="80" fill="#EAE6DC" />
          <rect x="190" y="358" width="125" height="85" fill="#DED9CE" />
          <rect x="500" y="313" width="135" height="130" fill="#EAE6DC" />
        </g>

        <g textAnchor="middle" fill="#1E1911" fontSize="14" fontWeight="700">
          <text x="122" y="208">침실3</text>
          <text x="252" y="208">침실2</text>
          <text x="407" y="222" fontSize="16">거실</text>
          <text x="567" y="225">침실1 (안방)</text>
          <text x="407" y="378">주방 · 식당</text>
          <text x="122" y="365">침실4 · 알파룸</text>
          <text x="252" y="323" fontSize="12">가족욕실</text>
          <text x="252" y="403" fontSize="12">현관 · 팬트리</text>
          <text x="567" y="360" fontSize="12">드레스룸</text>
          <text x="567" y="402" fontSize="12">부부욕실</text>
        </g>
        <polygon points="252,443 244,430 260,430" fill="#D93025" />
        <text x="390" y="485" textAnchor="middle" fill="#8C6715" fontSize="13" fontWeight="700">
          105㎡ · 최상층 펜트하우스 (105동 등 3세대)
        </text>
      </svg>
    );
  }

  // Page 12: 84A | Page 14: 84C | Page 15: 84D (Entrance on RIGHT-REAR, 침실1 on LEFT)
  if (typeId === '84A' || typeId === '84C' || typeId === '84D') {
    const is84C = typeId === '84C';
    const is84D = typeId === '84D';

    return (
      <svg
        viewBox="0 0 780 510"
        className="w-full h-auto block"
        role="img"
        aria-label={`${typeId} 실제 평면도`}
      >
        <rect width="780" height="510" fill="#FFFFFF" />

        {/* Rear Top Zone (Left -> Right) */}
        {/* Balcony 2 (Top Left) */}
        {is84D ? (
          <>
            {/* 84D: Vertical Balcony2 on top-left, tall Kitchen in center */}
            <rect x="112" y="56" width="84" height="106" fill="#E3DFD5" stroke="#1E1911" strokeWidth="6" />
            <rect x="65" y="138" width="47" height="114" fill="#EDE0C9" stroke="#1E1911" strokeWidth="6" />
            <rect x="112" y="162" width="84" height="90" fill="#EAE6DC" stroke="#1E1911" strokeWidth="6" />
            {/* Tall Kitchen */}
            <rect x="196" y="74" width="174" height="178" fill="#EDE0C9" stroke="#1E1911" strokeWidth="6" />
            {/* Pantry + Entry + Entry Storage + Family Bath */}
            <rect x="370" y="170" width="60" height="82" fill="#E7E1D3" stroke="#1E1911" strokeWidth="6" />
            <rect x="430" y="164" width="70" height="88" fill="#DCD7CB" stroke="#1E1911" strokeWidth="6" />
            <rect x="500" y="174" width="72" height="78" fill="#E7E1D3" stroke="#1E1911" strokeWidth="6" />
            <rect x="572" y="174" width="88" height="78" fill="#EAE6DC" stroke="#1E1911" strokeWidth="6" />
          </>
        ) : (
          <>
            {/* 84A & 84C: Horizontal Balcony2 top-left */}
            <rect x="108" y="88" width="122" height="72" fill="#E3DFD5" stroke="#1E1911" strokeWidth="6" />
            <rect x="65" y="130" width="52" height="122" fill="#EDE0C9" stroke="#1E1911" strokeWidth="6" />
            <rect x="117" y="160" width="113" height="92" fill="#EAE6DC" stroke="#1E1911" strokeWidth="6" />
            {/* Kitchen */}
            <rect x="230" y="102" width="215" height="150" fill="#EDE0C9" stroke="#1E1911" strokeWidth="6" />

            {/* 84C has 대피공간(하향식피난구) protruding above 팬트리 */}
            {is84C && (
              <rect x="445" y="106" width="82" height="66" fill="#D5D0C3" stroke="#1E1911" strokeWidth="6" />
            )}

            {/* Pantry, Entry Storage, Entry, Family Bath */}
            <rect x="445" y="172" width="66" height="80" fill="#E7E1D3" stroke="#1E1911" strokeWidth="6" />
            <rect x="511" y="172" width="46" height="80" fill="#E7E1D3" stroke="#1E1911" strokeWidth="6" />
            <rect x="557" y="162" width="68" height="90" fill="#DCD7CB" stroke="#1E1911" strokeWidth="6" />
            <rect x="625" y="172" width="70" height="80" fill="#EAE6DC" stroke="#1E1911" strokeWidth="6" />
          </>
        )}

        {/* Front 4-BAY Bottom Zone (Left -> Right: 침실1 | 거실 | 침실2 | 침실3) */}
        {is84D ? (
          <g stroke="#1E1911" strokeWidth="6">
            <rect x="65" y="252" width="131" height="135" fill="#EDE0C9" />
            <rect x="65" y="387" width="65" height="58" fill="#D8D3C6" />
            <rect x="130" y="387" width="66" height="58" fill="#E3DFD5" />
            <rect x="196" y="252" width="174" height="193" fill="#EDE0C9" />
            <rect x="370" y="252" width="142" height="193" fill="#EDE0C9" />
            <rect x="512" y="252" width="148" height="193" fill="#EDE0C9" />
          </g>
        ) : (
          <g stroke="#1E1911" strokeWidth="6">
            <rect x="65" y="252" width="165" height="132" fill="#EDE0C9" />
            <rect x="65" y="384" width="80" height="60" fill="#D8D3C6" />
            <rect x="145" y="384" width="85" height="60" fill="#E3DFD5" />
            <rect x="230" y="252" width="215" height="192" fill="#EDE0C9" />
            <rect x="445" y="252" width="125" height="192" fill="#EDE0C9" />
            <rect x="570" y="252" width="125" height="192" fill="#EDE0C9" />
          </g>
        )}

        {/* Orange Dashed 4-BAY Front Frame (Exact Education Material Motif) */}
        <rect
          x="52"
          y="246"
          width={is84D ? 622 : 656}
          height="212"
          fill="none"
          stroke="#D6762C"
          strokeWidth="3.5"
          strokeDasharray="10 6"
        />
        <text
          x={is84D ? 668 : 702}
          y="482"
          textAnchor="end"
          fill="#D6762C"
          fontSize="20"
          fontWeight="800"
        >
          4BAY
        </text>

        {/* Cross-Ventilation Blue Airflow Arrows (Exact PDF Visual) */}
        <g fill="none" stroke="#4D74A8" strokeWidth="8" strokeOpacity="0.55" strokeLinecap="round">
          <path d={is84D ? 'M 285 462 Q 268 290 292 60' : 'M 335 462 Q 318 290 342 75'} />
          <path d={is84D ? 'M 160 462 Q 152 340 152 46' : 'M 185 462 Q 170 300 105 90'} />
        </g>

        {/* Entrance Red Arrow Triangle (Top-Right Entry) */}
        <polygon
          points={
            is84D
              ? '465,160 456,144 474,144'
              : '591,158 582,142 600,142'
          }
          fill="#D93025"
        />

        {/* Room Labels */}
        {is84D ? (
          <g textAnchor="middle" fill="#1E1911" fontSize="13" fontWeight="700">
            <text x="154" y="114">발코니2</text>
            <text x="88" y="198" fontSize="11">드레스룸</text>
            <text x="154" y="211" fontSize="11">부부욕실</text>
            <text x="283" y="168" fontSize="15">주방</text>
            <text x="400" y="216" fontSize="11">팬트리</text>
            <text x="465" y="212" fontSize="12">현관</text>
            <text x="536" y="216" fontSize="11">현관창고</text>
            <text x="616" y="216" fontSize="11">가족욕실</text>

            <text x="130" y="324" fontSize="14">침실1</text>
            <text x="97" y="415" fontSize="10">실외기실</text>
            <text x="97" y="429" fontSize="8" fontWeight="500">(하향식피난구)</text>
            <text x="163" y="420" fontSize="11">발코니1</text>
            <text x="283" y="352" fontSize="16">거실</text>
            <text x="441" y="352" fontSize="14">침실2</text>
            <text x="586" y="352" fontSize="14">침실3</text>
          </g>
        ) : (
          <g textAnchor="middle" fill="#1E1911" fontSize="13" fontWeight="700">
            <text x="169" y="128">발코니2</text>
            <text x="91" y="195" fontSize="11">드레스룸</text>
            <text x="173" y="210" fontSize="11">부부욕실</text>
            <text x="337" y="182" fontSize="15">주방</text>

            {is84C && (
              <>
                <text x="486" y="138" fontSize="11">대피공간</text>
                <text x="486" y="153" fontSize="9" fontWeight="500">(하향식피난구)</text>
              </>
            )}

            <text x="478" y="216" fontSize="11">팬트리</text>
            <text x="534" y="210" fontSize="10">현관</text>
            <text x="534" y="224" fontSize="10">창고</text>
            <text x="591" y="212" fontSize="12">현관</text>
            <text x="660" y="216" fontSize="11">가족욕실</text>

            <text x="147" y="322" fontSize="14">침실1</text>
            <text x="105" y="413" fontSize="11">실외기실</text>
            <text x="105" y="427" fontSize="8" fontWeight="500">(하향식피난구)</text>
            <text x="187" y="418" fontSize="12">발코니1</text>
            <text x="337" y="352" fontSize="16">거실</text>
            <text x="507" y="352" fontSize="14">침실2</text>
            <text x="632" y="352" fontSize="14">침실3</text>
          </g>
        )}
      </svg>
    );
  }

  // Page 13: 84B | Page 16: 84E (Mirror-oriented 4BAY: Entrance on LEFT-REAR, 침실1 on RIGHT)
  const is84E = typeId === '84E';

  return (
    <svg
      viewBox="0 0 780 510"
      className="w-full h-auto block"
      role="img"
      aria-label={`${typeId} 실제 평면도`}
    >
      <rect width="780" height="510" fill="#FFFFFF" />

      {/* Rear Top Zone (Left -> Right) */}
      {is84E ? (
        <>
          {/* 84E: 가족욕실 far-left, 현관, 현관창고, 팬트리, 주방, 발코니2/부부욕실/드레스룸 right */}
          <rect x="65" y="172" width="70" height="80" fill="#EAE6DC" stroke="#1E1911" strokeWidth="6" />
          <rect x="135" y="162" width="68" height="90" fill="#DCD7CB" stroke="#1E1911" strokeWidth="6" />
          <rect x="203" y="172" width="46" height="80" fill="#E7E1D3" stroke="#1E1911" strokeWidth="6" />
          <rect x="249" y="172" width="66" height="80" fill="#E7E1D3" stroke="#1E1911" strokeWidth="6" />
          <rect x="315" y="102" width="215" height="150" fill="#EDE0C9" stroke="#1E1911" strokeWidth="6" />
          <rect x="530" y="88" width="122" height="72" fill="#E3DFD5" stroke="#1E1911" strokeWidth="6" />
          <rect x="530" y="160" width="113" height="92" fill="#EAE6DC" stroke="#1E1911" strokeWidth="6" />
          <rect x="643" y="130" width="52" height="122" fill="#EDE0C9" stroke="#1E1911" strokeWidth="6" />
        </>
      ) : (
        <>
          {/* 84B: 현관창고 far-left, 현관, 가족욕실, 팬트리, 주방, 발코니2/부부욕실/드레스룸 right */}
          <rect x="65" y="172" width="52" height="80" fill="#E7E1D3" stroke="#1E1911" strokeWidth="6" />
          <rect x="117" y="162" width="68" height="90" fill="#DCD7CB" stroke="#1E1911" strokeWidth="6" />
          <rect x="185" y="172" width="76" height="80" fill="#EAE6DC" stroke="#1E1911" strokeWidth="6" />
          <rect x="261" y="172" width="54" height="80" fill="#E7E1D3" stroke="#1E1911" strokeWidth="6" />
          <rect x="315" y="102" width="215" height="150" fill="#EDE0C9" stroke="#1E1911" strokeWidth="6" />
          <rect x="530" y="88" width="122" height="72" fill="#E3DFD5" stroke="#1E1911" strokeWidth="6" />
          <rect x="530" y="160" width="113" height="92" fill="#EAE6DC" stroke="#1E1911" strokeWidth="6" />
          <rect x="643" y="130" width="52" height="122" fill="#EDE0C9" stroke="#1E1911" strokeWidth="6" />
        </>
      )}

      {/* Front 4-BAY Bottom Zone (Left -> Right: 침실3 | 침실2 | 거실 | 침실1) */}
      <g stroke="#1E1911" strokeWidth="6">
        <rect x="65" y="252" width="125" height="192" fill="#EDE0C9" />
        <rect x="190" y="252" width="125" height="192" fill="#EDE0C9" />
        <rect x="315" y="252" width="215" height="192" fill="#EDE0C9" />
        <rect x="530" y="252" width="165" height="132" fill="#EDE0C9" />
        <rect x="530" y="384" width="85" height="60" fill="#E3DFD5" />
        <rect x="615" y="384" width="80" height="60" fill="#D8D3C6" />
      </g>

      {/* Orange Dashed 4-BAY Front Frame */}
      <rect
        x="52"
        y="246"
        width="656"
        height="212"
        fill="none"
        stroke="#D6762C"
        strokeWidth="3.5"
        strokeDasharray="10 6"
      />
      <text x="698" y="482" textAnchor="end" fill="#D6762C" fontSize="20" fontWeight="800">
        4BAY
      </text>

      {/* Cross-Ventilation Blue Airflow Arrows */}
      <g fill="none" stroke="#4D74A8" strokeWidth="8" strokeOpacity="0.55" strokeLinecap="round">
        <path d="M 422 462 Q 440 290 415 75" />
        <path d="M 575 462 Q 590 300 655 90" />
      </g>

      {/* Entrance Red Arrow Triangle (Top-Left Entry) */}
      <polygon
        points={is84E ? '169,158 160,142 178,142' : '151,158 142,142 160,142'}
        fill="#D93025"
      />

      {/* Labels */}
      {is84E ? (
        <g textAnchor="middle" fill="#1E1911" fontSize="13" fontWeight="700">
          <text x="100" y="216" fontSize="11">가족욕실</text>
          <text x="169" y="212" fontSize="12">현관</text>
          <text x="226" y="210" fontSize="10">현관</text>
          <text x="226" y="224" fontSize="10">창고</text>
          <text x="282" y="216" fontSize="11">팬트리</text>
        </g>
      ) : (
        <g textAnchor="middle" fill="#1E1911" fontSize="13" fontWeight="700">
          <text x="91" y="210" fontSize="10">현관</text>
          <text x="91" y="224" fontSize="10">창고</text>
          <text x="151" y="212" fontSize="12">현관</text>
          <text x="223" y="216" fontSize="11">가족욕실</text>
          <text x="288" y="216" fontSize="11">팬트리</text>
        </g>
      )}

      <g textAnchor="middle" fill="#1E1911" fontSize="13" fontWeight="700">
        <text x="422" y="182" fontSize="15">주방</text>
        <text x="591" y="128">발코니2</text>
        <text x="586" y="210" fontSize="11">부부욕실</text>
        <text x="669" y="195" fontSize="11">드레스룸</text>

        <text x="127" y="352" fontSize="14">침실3</text>
        <text x="252" y="352" fontSize="14">침실2</text>
        <text x="422" y="352" fontSize="16">거실</text>
        <text x="612" y="322" fontSize="14">침실1</text>
        <text x="572" y="418" fontSize="12">발코니1</text>
        <text x="655" y="413" fontSize="11">실외기실</text>
        <text x="655" y="427" fontSize="8" fontWeight="500">(하향식피난구)</text>
      </g>
    </svg>
  );
}
