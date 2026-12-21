import { memo } from "react";

const ink = "#241f1a";
const orange = "#ff711a";
const degrees = 180 / Math.PI;

// Ground coordinates in the 1536 × 1024 illustration. The road bends uphill
// on the right, so the tire contact line changes along with the perspective.
export function curb(x: number) {
  const dx = x - 700;
  return 862 - .106 * dx - .00013 * Math.max(0, dx) ** 2;
}

export function grade(x: number) {
  return -.106 - .00026 * Math.max(0, x - 700);
}

function Tire({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) skewY(-11) scale(.78 1)`}>
      <ellipse cx="-6" rx="20" ry="23" fill={ink}/>
      <circle r="21" fill="#49443e"/>
      <circle r="14" fill="#fffdf6"/>
      <g transform={`rotate(${angle})`}>
        <circle r="4" fill="#9b9891"/>
        <path d="M0 -10v3M9 0H7M0 9V7M-9 0H-7" strokeWidth="2.6"/>
      </g>
    </g>
  );
}

const Cab = memo(function Cab() {
  return (
    <>
      {/* Steel drop sides and the boxes in the truck bed. */}
      <path d="M8 -48V-86L98 -105L136 -91V-54Z" fill="#ddd9d1"/>
      {[ [20,-85], [59,-92], [92,-99], [52,-118], [12,-111] ].map(([x,y],i) =>
        <g key={i} transform={`translate(${x} ${y})`} fill={i === 2 ? "#f8ede0" : orange} strokeWidth="1.5">
          <path d="M0 0L27 -6L39 -1V27L12 33L0 28Z"/>
          <path d="M0 0L12 5L39 -1M12 5V33M23 -2L26 2V11" fill="none"/>
          <path d="M3 9L8 11V21L3 19Z" stroke="none" fill="#fff0df"/>
        </g>
      )}
      <path d="M13 -64L137 -91V-64L14 -36Z"/>
      <path d="M17 -60L136 -86M26 -43L130 -67M36 -62V-55M90 -74V-67M128 -83V-75" fill="none"/>
      <path d="M28 -51H56L51 -33L29 -29ZM125 -65V-53L137 -56V-63Z" fill="#77716a"/>
      {/* Cab, windshield, driver and passenger-side door. */}
      <path d="M-135 -19L-133 -75L-103 -129Q-99 -143 -76 -147L-28 -157L13 -154Q24 -154 24 -142L28 -29L13 -24Q8 -58 -14 -54Q-35 -50 -38 -6L-128 -9Q-138 -10 -135 -19Z"/>
      <path d="M-130 -79L-99 -133Q-96 -140 -81 -140L-28 -136L-44 -75Z" fill="#f4f2ec"/>
      <path d="M-76 -77Q-70 -105 -47 -106L-42 -83L-45 -76Z" fill={orange}/>
      <path d="M-60 -104L-63 -113L-66 -112L-63 -119Q-58 -131 -46 -119L-47 -110L-52 -105Z" fill="#fffaf0"/>
      <path d="M-71 -122L-63 -124Q-57 -139 -44 -129L-42 -120Z" fill={orange}/>
      <path d="M-61 -118h1M-49 -120L-47 -112L-44 -119M-62 -109h4M-69 -85L-81 -91Q-88 -94 -92 -87M-83 -79L-89 -87" fill="none"/>
      <path d="M-55 -92L-68 -88L-79 -94L-84 -90L-69 -80L-54 -82Z" strokeWidth="1.6" fill={orange}/>
      <path d="M-82 -93Q-87 -98 -88 -90L-82 -87Z" strokeWidth="1.6"/>
      <path d="M-132 -73L-50 -70M-83 -80L-100 -81M-65 -81L-74 -82" strokeWidth="1.4"/>
      <path d="M-92 -143L-27 -140Q-21 -140 -22 -135L-39 -73V-6M-133 -49L-40 -46M-127 -35L-47 -32M-26 -146L9 -152" strokeWidth="1.3" fill="none"/>
      <path d="M-124 -59L-114 -58L-109 -48L-130 -49L-130 -58ZM-75 -57L-49 -56L-50 -43L-79 -45Z" fill="#ece9df"/>
      <path d="M-103 -54H-85M-114 -41L-83 -40M-114 -31L-85 -30" strokeWidth="5"/>
      <path d="M-104 -27L-85 -26V-11L-104 -12Z"/>
      <path d="M-30 -85L-16 -132L12 -138L14 -86Z" fill="#dedbd4"/>
      <path d="M-13 -130L-25 -90L6 -94Q1 -115 8 -132Z" fill="#655f58"/>
      <path d="M-29 -79L14 -82L15 -48M-34 -61L-33 -43M8 -76H1M-17 -103L-9 -129M-10 -104L-4 -127" fill="none" strokeWidth="1.4"/>
      <path d="M-37 -92L-29 -94L-28 -78L-36 -77Z" fill={ink}/>
    </>
  );
});

const Car = memo(function Car() {
  return (
    <>
      <path d="M-135 -40Q-133 -61 -116 -69L-66 -86Q-35 -125 -10 -128L48 -138Q78 -139 89 -123L112 -101L129 -94L134 -53L117 -46Q113 -83 87 -78Q66 -74 65 -36L-27 -14Q-28 -51 -51 -48Q-75 -45 -78 -3L-125 -9Q-140 -12 -135 -40Z" fill="#fcfaf2"/>
      <path d="M-60 -86L-28 -118Q-17 -124 0 -123L33 -122L4 -88Z" fill="#dcdedb"/>
      <path d="M-27 -88Q-27 -102 -12 -102L-7 -99L-3 -88Z" fill="#54504c"/>
      <path d="M-19 -102L-20 -111L-15 -116L-6 -114L-6 -105L-13 -100Z" fill="#fffaf1" strokeWidth="1.6"/>
      <path d="M-21 -112Q-18 -122 -6 -116L-6 -107L-12 -112Z" fill={ink}/>
      <path d="M14 -89L43 -123L80 -128L106 -108Z" fill="#524f48"/>
      <path d="M55 -126L52 -96M20 -94L36 -115M80 -110L86 -116M-39 -91L-17 -115M-31 -90L-9 -114" stroke="white" strokeWidth="3.5"/>
      <path d="M44 -98L53 -118L62 -113L65 -100ZM12 -92L28 -98L32 -88L17 -84Z" fill={orange}/>
      <path d="M-128 -59L-55 -53L4 -88L0 -30L57 -44L53 -95M-108 -68L-22 -69M-5 -84L-56 -59M75 -85L66 -84M43 -76L36 -75M95 -97L125 -101" fill="none" strokeWidth="1.4"/>
      <path d="M-130 -39L-81 -35L-89 -21L-130 -25Z" fill={ink}/>
      <path d="M-121 -34L-98 -32V-23H-121ZM-84 -51L-52 -56L-62 -42L-86 -43ZM-134 -54L-123 -52L-123 -44H-134Z"/>
      <path d="M108 -95L131 -91V-82L118 -81Z" fill={orange}/>
    </>
  );
});

function MotorVehicle({ x, truck }: { x: number; truck?: boolean }) {
  if (x < -145 || x > 1670) return null;
  const scale = 1 - (x - 600) * .00017;
  const angle = -degrees * Math.log(scale) / (.00017 * 21);
  const shear = Math.atan(grade(x) + .2) * degrees;
  return (
    <g transform={`translate(${x} ${curb(x) + 68 * scale}) scale(${scale}) skewY(${shear})`} fill="white" strokeWidth="2.1">
      <path d="M-156 7L92 -48L-76 -5L124 -43L-51 0L-122 -5Z" fill="#594f44" opacity=".42"/>
      <path d="M-113 -26L100 -75L110 -49L-60 -11Z" fill={ink}/>
      <ellipse cx="-104" cy="-15" rx="16" ry="19" fill={ink}/>
      <Tire x={truck ? -14 : -52} y={truck ? -19 : -12} angle={angle}/>
      <Tire x={90} y={-40} angle={angle}/>
      {truck ? <Cab/> : <Car/>}
    </g>
  );
}

function Wheel({ x, roll }: { x: number; roll: number }) {
  return (
    <g transform={`translate(${x} -28) scale(.84 1) rotate(${roll})`}>
      <circle r="27" strokeWidth="3.8"/>
      <circle r="24" strokeWidth=".9"/>
      <path d="M-24 0H24M0 -24V24M-17 -17L17 17M17 -17L-17 17" strokeWidth=".75" opacity=".65"/>
      <circle r="3" fill="white"/>
    </g>
  );
}

// Both shoes stay on opposite ends of a rotating crank. The knees are the
// forward intersections of the upper and lower leg circles.
function Pedal({ phase, far }: { phase: number; far?: boolean }) {
  const x = 3 + 14 * Math.cos(phase);
  const y = -41 + 14 * Math.sin(phase);
  const dx = x + 14;
  const dy = y + 85;
  const f = Math.sqrt(34 ** 2 / (dx * dx + dy * dy) - .25);
  const kneeX = -14 + dx / 2 + dy * f;
  const kneeY = -85 + dy / 2 - dx * f;
  const leg = `M-14 -85L${kneeX} ${kneeY}L${x} ${y}`;
  return (
    <g>
      <path d={`M3 -34L${x} ${y + 7}`} strokeWidth="3"/>
      <path d={leg} strokeWidth="14"/>
      <path d={leg} stroke={far ? "#45413c" : "#706a61"} strokeWidth="10"/>
      <path transform={`translate(${x} ${y})`} d="M-6 -3L4 -3L12 3V6H-6Z" fill="white"/>
    </g>
  );
}

function Cyclist({ x }: { x: number }) {
  if (x < 0 || x > 1610) return null;
  const scale = 1 - (x - 940) * .00016;
  const distance = -Math.log(scale) / .00016;
  const phase = distance / 53;
  const roll = distance / 27 * degrees;
  return (
    <g transform={`translate(${x} ${curb(x) + 21 * scale}) scale(${scale}) skewY(${Math.atan(grade(x)) * degrees})`} strokeWidth="2">
      <path d="M-72 0L62 1L-26 4" strokeWidth="1.2" opacity=".45"/>
      <Pedal phase={phase + Math.PI} far/>
      <Wheel x={-42} roll={roll}/><Wheel x={42} roll={roll}/>
      <path d="M-42 -28L-12 -70L3 -34L31 -69L-12 -70M-42 -28L3 -34M42 -28L26 -87L41 -87M-12 -70L-16 -80" strokeWidth="3.2"/>
      <path d="M-28 -82H-5" strokeWidth="5"/>
      <circle cx="3" cy="-34" r="9" fill="white"/>
      <Pedal phase={phase}/>
      <g transform={`rotate(${2 * Math.sin(2 * phase)} -14 -85)`} fill="white">
        <path d="M-24 -82Q-19 -112 6 -123L18 -116L-4 -83Z"/>
        <path d="M-19 -89L-6 -89L0 -83L-12 -78L-23 -80Z" fill="#655e56"/>
        <path d="M8 -120L10 -129L22 -136L28 -125L31 -119L27 -119L24 -112L17 -116L15 -111Z"/>
        <path d="M11 -122Q-3 -134 14 -142Q27 -147 29 -131L21 -133L19 -124L15 -128Z" fill={ink}/>
        <path d="M4 -120Q11 -124 15 -114L24 -101L43 -90L40 -84L19 -94L6 -108Z"/>
        <path d="M10 -114Q-3 -139 -29 -111L-37 -99L-20 -91Z" fill={orange}/>
        <path d="M-28 -108L-19 -104L-10 -112L-20 -116Z" strokeWidth="1"/>
        <path d="M-17 -95L4 -119L11 -114M22 -126H25M-5 -95L-12 -98" strokeWidth="1.4" fill="none"/>
      </g>
    </g>
  );
}

export function Traffic({ time }: { time: number }) {
  // Vehicles wrap outside the canvas. Stagger the car and the delivery truck
  // by half a lap so they always share the same left-hand traffic lane.
  const westbound = (offset: number) => 1690 - 3360 * ((time + offset) % 1);
  const cyclist = 1760 * ((time * 2 + .76) % 1) - 100;
  return (
    <>
      <Cyclist x={cyclist}/>
      <MotorVehicle x={westbound(.36)} truck/>
      <MotorVehicle x={westbound(.86)}/>
    </>
  );
}
