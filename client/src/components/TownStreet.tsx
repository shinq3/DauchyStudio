import { memo, useId } from "react";
import town from "@/assets/studio/town-loop.webp";
import { curb, grade, Traffic } from "./TownTraffic";

const orange = "#ff6715";
const ink = "#201e1c";
const tau = 2 * Math.PI;
const degrees = 360 / tau;

function ease(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

function Hoist({ time }: { time: number }) {
  // The trolley follows the lower chord of the jib, in the drawing's perspective.
  const travel = ease((time - .18) / .53);
  const x = 1230 + 112 * travel;
  const y = 158 - (x - 1145) * .28;
  const drop = 89 - 58 * ease(time / .35) + 70 * ease((time - .64) / .36);
  const sway = -6 * Math.sin(travel * tau) + 2 * Math.sin(time * 3 * tau);
  return (
    <g transform={`translate(${x} ${y})`} fill="white" strokeWidth="1.8">
      <path d="M-10 0L9 -5V3L-10 8Z" fill={ink}/>
      <path d="M-7 1L6 -3V1L-7 5Z" fill={orange} stroke="none"/>
      <path d={`M-6 6L${sway - 3} ${drop} M5 2L${sway + 3} ${drop}`}/>
      <g transform={`translate(${sway} ${drop}) rotate(${sway * .35})`}>
        <path d="M-5 -2L0 -5L5 -3L3 6L0 9L-3 6Z"/>
        <path d="M0 9Q-5 14 0 15Q4 15 3 11" fill="none"/>
        <circle r="1.5" fill={ink}/>
        <path d="M-20 54L0 15L25 60" fill="none"/>
        <path d="M-46 50L-36 45L50 59L40 64V77L-46 62Z"/>
        <path d="M40 64L50 59V71L40 77Z" fill="#696662"/>
        <path d="M-46 50L40 64M-46 55L40 70M-46 60L40 75M-40 48L45 62" fill="none" strokeWidth="1.4"/>
        <path d="M-18 67L-18 54L0 16L17 60V73" stroke={orange} strokeWidth="3.2" fill="none"/>
      </g>
    </g>
  );
}

// One cycle is two steps. Plant each foot for 56% of the cycle.
// Solve the two leg joints from the ankle target, including the grade of the road.
function Leg({ phase, stride, slope, hip, far, light }: {
  phase: number; stride: number; slope: number; hip: number; far: boolean; light: boolean;
}) {
  const swing = Math.max(0, (phase - .56) / .44);
  const reach = stride * (.28 - phase + ease(swing));
  const toeOff = ease((phase - .43) / .14) * (1 - ease((phase - .6) / .15));
  const lift = 5 * toeOff + 9 * Math.sin(swing * Math.PI) ** 2;
  const ankle = -7 + slope * reach - lift + (far ? -.7 : .7);
  const height = ankle - hip;
  const bend = Math.acos(Math.min(1, Math.hypot(reach, height) / 82));
  const angle = Math.atan2(reach, height);
  const thigh = -(angle + bend) * degrees;
  const knee = 2 * bend * degrees;
  const foot = Math.atan(slope) * degrees + 19 * toeOff + 18 * Math.sin(tau * swing) * Math.sin(Math.PI * swing);
  const cloth = light ? (far ? "#aaa8a1" : "#f9f6ed") : (far ? "#302e2a" : "#54514d");
  return (
    <g transform={`translate(0 ${hip}) rotate(${thigh})`} fill={cloth}>
      <g transform={`translate(0 41) rotate(${knee})`}>
        <g transform={`translate(0 41) rotate(${foot - thigh - knee})`}>
          <path d="M-6 -6H4Q7 0 14 1Q18 2 16 6L-6 7Z" fill={ink}/>
          <path d="M-5 5L15 4" stroke="white" strokeWidth="1.5"/>
        </g>
        <path d="M-8 -3Q-9 11 -7 19L-8 35L-6 39L6 39L5 35L8 -3" />
        <path d="M-6 34L1 36M4 4L1 24" fill="none" strokeWidth="1.1"/>
      </g>
      <path d="M-12 -4Q-13 5 -8 39L-5 43L8 42L9 21L13 2L9 -7Z" strokeWidth="1.5"/>
      <path d="M-7 8L-4 33M-7 40L1 37" strokeWidth="1.1" fill="none"/>
    </g>
  );
}

function Arm({ angle, bag }: { angle: number; bag?: boolean }) {
  return (
    <g transform={`translate(0 -43) rotate(${angle})`}>
      <path d="M-7 0Q-7 -8 1 -8Q7 -8 7 1L6 24L11 44L3 46L-6 26Z" fill="#fffdf5"/>
      <path d="M-4 27L3 23M-3 30L0 28M3 42L10 40" fill="none" strokeWidth="1"/>
      <g transform={`translate(7 46) rotate(${-angle * .72})`}>
        {bag && <>
          <path d="M-8 16Q0 -13 8 16" fill="none"/>
          <path d="M-13 14L12 13L16 37L-15 38Z" fill={orange}/>
          <path d="M-9 15L-11 35L12 35M8 17L10 29" strokeWidth="1" fill="none"/>
        </>}
        <path d="M-3 -1L3 -2L5 5L1 9L-3 6Z" fill="#fff9ef"/>
      </g>
    </g>
  );
}

function Walker({ time, tote }: { time: number; tote?: boolean }) {
  const scale = tote ? .76 : .81;
  const direction = tote ? -1 : 1;
  const cycles = tote ? 17 : 16;
  const travel = 1170;
  const phase = ((tote ? .54 : .015) + time * cycles) % 1;
  const x = tote ? 1390 - time * travel : 220 + time * travel;
  const y = curb(x) - (tote ? 12 : 29);
  const visibility = ease((x - 220) / 115) * ease((1390 - x) / 125);
  const hip = -85 + 3 * Math.cos((phase - .03) * tau * 2);
  const swing = Math.cos((phase - .025) * tau);
  const leg = { stride: travel / cycles / scale, slope: direction * grade(x), hip, light: !!tote };
  return (
    <g opacity={visibility} transform={`translate(${x} ${y}) scale(${direction * scale} ${scale})`}>
      <path d="M-39 4L16 -2L-23 5L22 1M-28 6L15 4" transform={`rotate(${-8 * direction})`} opacity=".6" strokeWidth="1.3"/>
      <Leg {...leg} phase={(phase + .5) % 1} far />
      <Leg {...leg} phase={phase} far={false}/>
      <g transform={`translate(0 ${hip}) rotate(5)`}>
        <Arm angle={-27 * swing + 4}/>
        {tote && <path fill={ink} d="M-8 -73Q-14 -72 -15 -60Q-15 -48 -27 -47Q-18 -36 -5 -47L1 -68Z"/>}
        <path fill="#fffbf4" d="M-7 -49L-6 -61Q-13 -76 2 -77Q13 -77 12 -68L15 -62L12 -61L10 -55L4 -55L4 -48Z"/>
        <path fill={ink} d="M-6 -59Q-18 -66 -10 -76Q-5 -82 6 -79Q16 -77 13 -70L9 -72L6 -68L3 -70L1 -64Q-5 -68 -4 -62Z"/>
        <path d="M8 -65L9 -65M6 -58L10 -58M-8 -63L-5 -60" strokeWidth="1.3"/>
        <path fill={tote ? "#fff9ea" : "white"} d="M-7 -55L6 -51L13 -42L16 -30L12 -18L16 1L9 5L-15 3L-13 -21L-14 -38Q-14 -49 -7 -55Z"/>
        <path d="M-7 -54L4 -44L6 -51M14 -7L6 -10M14 -4L8 -4M-11 -16L-4 -14" fill="none" strokeWidth="1.4"/>
        {!tote && <>
          <path fill={ink} d="M-13 -44Q-29 -47 -30 -36L-33 -11Q-31 -4 -14 -5L-10 -34Q-2 -57 6 -45Q9 -34 8 -19L5 -21Q4 -54 -8 -41Z"/>
          <path d="M-28 -28L-17 -26L-19 -13L-30 -15M-21 -42L-24 -31M-12 -35L-16 -10" stroke="white" fill="none" strokeWidth="1.2"/>
        </>}
        <Arm angle={(tote ? 14 : 26) * swing + 5} bag={tote}/>
      </g>
    </g>
  );
}

function Barista({ time }: { time: number }) {
  const side = ease((time - .08) / .23) - ease((time - .68) / .26);
  const wave = ease((time - .31) / .07) - ease((time - .58) / .08);
  const wrist = wave * (111 + 24 * Math.sin(8 * tau * time));
  const step = Math.sin(12 * tau * time) * Math.sin(Math.PI * side);
  return (
    <g transform={`translate(${260 + 34 * side} 687)`} fill="#fffdf6" strokeWidth="1.6">
      <g transform={`rotate(${step * 4 - wave * 5} 0 0)`}>
        <path d="M-16 -2L-14 -24Q-11 -34 0 -32Q14 -32 16 -17L16 -1Z"/>
        <path d="M-10 -2L-8 -24H6L10 -2Z" fill={orange}/>
        <path d="M-7 -23L-6 -31M5 -24L4 -30M-5 -9L5 -10" fill="none"/>
        <g transform={`rotate(${13 - wave * 22} 0 -29)`}>
          <path d="M-5 -31L-9 -43Q0 -58 9 -43L10 -36L5 -30Z"/>
          <path d="M-8 -35Q-17 -48 -4 -52Q8 -56 11 -44L5 -46L0 -42L-4 -43L-5 -36Z" fill={ink}/>
          <path d="M0 -39H1M6 -40H7M2 -35Q5 -33 6 -36" fill="none" strokeWidth="1.2"/>
        </g>
        <path d="M-13 -23L-17 -7L-4 -5L-4 -1H-19L-21 -10L-17 -21"/>
        <g transform={`rotate(${wave * -32} 11 -25)`}>
          <path d="M8 -24Q13 -32 16 -24L20 -12L13 -10Z"/>
          <g transform={`translate(16 -12) rotate(${-wrist})`}>
            <path d="M-3 -1L-2 10L4 10L3 -1"/>
            <path d="M-2 10L-4 14L-1 13V18L4 16L3 10Z"/>
          </g>
        </g>
      </g>
    </g>
  );
}

// Reuse the same artwork for the objects that should occlude the traffic.
const Foreground = memo(function Foreground() {
  const clip = useId();
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <path d="M691 961L693 855L680 825L663 820L638 822L645 801L636 789L653 776L667 760L690 759L703 745L717 762L741 764L739 779L758 792L744 803L744 812L723 813L708 833L700 854L702 956Z"/>
          <path d="M573 983L594 949L627 938L657 921L690 935L720 942L746 924L765 944L786 956L804 953L837 978L851 1012L573 1012Z"/>
          <path d="M718 954V892H731V954ZM784 998V941H803V1002ZM1073 953V869H1089V954Z"/>
          <path d="M1127 927V882L1207 868L1267 860L1340 840L1390 825L1406 815L1387 793L1407 776L1423 749L1471 728L1490 750L1511 844L1351 921L1127 966Z"/>
        </clipPath>
      </defs>
      <image href={town} width="1536" height="1024" clipPath={`url(#${clip})`}/>
    </>
  );
});

export default function TownStreet({time}: {time: number}) {
  const id = useId();
  const posts = id + "-posts";
  const fade = id + "-fade";
  const mask = id + "-road";
  const crane = (1 - Math.cos((time + .12) * tau)) / 2;
  return (
    <g stroke={ink} strokeWidth="1.9" strokeLinecap="round">
      <defs>
        <clipPath id={posts}>
          <path d="M430 800V697H441V800ZM575 855V805H587V855ZM759 839V787H771V839ZM838 829V780H850V829ZM909 820V771H921V820ZM985 807V761H997V807ZM1056 798V750H1069V798Z"/>
          <path d="M1102 790V742H1114V790ZM1117 788V713H1128V788ZM1132 782V728H1144V782ZM1190 765V718H1203V765ZM1122 751L1195 732V737L1122 756ZM1122 770L1195 750V755L1122 775Z"/>
        </clipPath>
        <linearGradient id={fade}>
          <stop offset="0" stopColor="white" stopOpacity="0"/>
          <stop offset=".19" stopColor="white"/>
          <stop offset=".88" stopColor="white"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="480" width="1536" height="544">
          <rect x="0" y="480" width="1536" height="544" fill={`url(#${fade})`} stroke="none"/>
        </mask>
      </defs>
      <Hoist time={crane}/>
      <Barista time={(time * 2 + .25) % 1}/>
      <Walker time={(time + .49) % 1}/>
      <Walker time={(time + .33) % 1} tote/>
      <image href={town} width="1536" height="1024" clipPath={`url(#${posts})`}/>
      <g mask={`url(#${mask})`}>
        <Traffic time={time}/>
      </g>
      <Foreground/>
    </g>
  );
}
