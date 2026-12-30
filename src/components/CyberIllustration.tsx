import React from 'react';
import { ShieldCheck, Lock, Terminal, Radar } from 'lucide-react';

/**
 * Hero Cybersecurity Workstation Illustration
 * Bespoke layered SVG + CSS editorial composition featuring:
 * - Large rounded crimson-red geometric shape backdrop (echoing reference aesthetic)
 * - Modern dark/silver cybersecurity laptop with active console
 * - Floating translucent digital shield emblem
 * - Connected network nodes with animated packet flow
 * - Floating minimalist info cards & handwritten annotation
 */
export const HeroCyberIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-[560px] mx-auto pt-4 pb-6 lg:py-0 select-none">
      {/* Subtle architectural dot matrix behind upper corner */}
      <div
        className="absolute -top-3 right-8 w-24 h-24 dot-accent-matrix opacity-70 pointer-events-none"
        aria-hidden="true"
      />

      {/* Handwritten editorial callout (top-right, inspired by reference layout) */}
      <div
        className="hidden sm:block absolute -top-2 right-0 lg:-right-6 z-20 rotate-[7deg] pointer-events-none"
        aria-hidden="true"
      >
        <p className="font-script text-[28px] xl:text-[32px] leading-[1.02] font-semibold text-ink">
          Securing the
          <br />
          Digital Future
        </p>
        <svg viewBox="0 0 130 20" className="w-28 h-5 mt-0.5 text-[#E50914]" fill="none">
          <path
            d="M4 13C38 4 86 4 126 11"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Main layered illustration stage */}
      <div className="relative aspect-[1.06/1] w-full flex items-center justify-center">
        {/* Large rounded crimson geometric backdrop shape */}
        <svg
          viewBox="0 0 540 500"
          fill="none"
          className="w-full h-full overflow-visible"
          role="img"
          aria-label="Custom cybersecurity workstation illustration showing a laptop with a security console, floating shield, terminal card, and connected network nodes over a crimson geometric shape"
        >
          <defs>
            <linearGradient id="heroCrimsonGrad" x1="120" y1="60" x2="460" y2="450" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF2638" />
              <stop offset="55%" stopColor="#E50914" />
              <stop offset="100%" stopColor="#B80012" />
            </linearGradient>
            <linearGradient id="heroSlateGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1A2434" />
              <stop offset="100%" stopColor="#090F17" />
            </linearGradient>
            <linearGradient id="heroMetalGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
            <linearGradient id="shieldGlass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#F1F5F9" stopOpacity="0.88" />
            </linearGradient>
            <filter id="softShadow" x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#090F17" floodOpacity="0.2" />
            </filter>
            <filter id="crimsonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="20" floodColor="#E50914" floodOpacity="0.28" />
            </filter>
          </defs>

          {/* Subtle rotated soft shape behind for depth */}
          <rect
            x="105"
            y="84"
            width="290"
            height="325"
            rx="58"
            transform="rotate(-11 250 246)"
            className="fill-[#E5E7EB]/60 dark:fill-white/[0.04]"
          />

          {/* Primary bold rounded crimson-red geometric shape */}
          <path
            d="M178 96C198 62 241 49 278 65L396 116C433 132 452 174 438 212L376 382C362 420 321 440 282 426L146 376C106 361 86 318 102 278L178 96Z"
            fill="url(#heroCrimsonGrad)"
            filter="url(#crimsonGlow)"
          />

          {/* Fine concentric orbit line around the geometry */}
          <ellipse
            cx="275"
            cy="248"
            rx="212"
            ry="152"
            transform="rotate(-12 275 248)"
            className="stroke-[#101218]/10 dark:stroke-white/10"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />

          {/* Subtle abstract binary code strip */}
          <g className="font-mono fill-white/30" fontSize="10" fontWeight="500">
            <text x="195" y="106">01001100 01000001</text>
            <text x="225" y="122">10110010 00110101</text>
          </g>

          {/* Connected network topology nodes with animated packets */}
          <g>
            <path
              d="M96 178L165 148L240 165"
              className="stroke-[#101218]/25 dark:stroke-white/25"
              strokeWidth="1.6"
              fill="none"
            />
            <path
              d="M96 178L165 148L240 165"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              fill="none"
              className="animate-packet"
              strokeOpacity="0.85"
            />
            <path
              d="M362 316L435 288L468 232"
              className="stroke-[#101218]/25 dark:stroke-white/25"
              strokeWidth="1.6"
              fill="none"
            />
            <path
              d="M362 316L435 288L468 232"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              fill="none"
              className="animate-packet"
              strokeOpacity="0.8"
            />
            <circle cx="96" cy="178" r="8" className="fill-white dark:fill-[#151D28]" stroke="#E50914" strokeWidth="2.5" />
            <circle cx="165" cy="148" r="6" fill="#090F17" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="435" cy="288" r="7.5" className="fill-white dark:fill-[#151D28]" stroke="#E50914" strokeWidth="2.5" />
            <circle cx="468" cy="232" r="5.5" fill="#090F17" stroke="#FF2638" strokeWidth="2" />
          </g>

          {/* Foreground modern cybersecurity laptop / workstation */}
          <g filter="url(#softShadow)">
            {/* Screen bezel */}
            <rect
              x="114"
              y="162"
              width="302"
              height="198"
              rx="18"
              fill="url(#heroSlateGrad)"
              stroke="#334155"
              strokeWidth="2.2"
            />
            {/* Camera notch dot */}
            <circle cx="265" cy="174" r="2.2" fill="#475569" />

            {/* Inner screen display */}
            <rect x="128" y="185" width="274" height="162" rx="10" fill="#0B1320" />

            {/* Top window bar inside screen */}
            <rect x="128" y="185" width="274" height="24" rx="10" fill="#131E30" />
            <rect x="128" y="199" width="274" height="10" fill="#131E30" />
            <circle cx="143" cy="197" r="3.4" fill="#FF5F56" />
            <circle cx="155" cy="197" r="3.4" fill="#FFBD2E" />
            <circle cx="167" cy="197" r="3.4" fill="#27C93F" />
            <text
              x="184"
              y="200.5"
              fill="#94A3B8"
              fontSize="9"
              className="font-mono"
            >
              cyberlab — security-console
            </text>

            {/* Left mini sidebar inside dashboard */}
            <rect x="138" y="218" width="66" height="118" rx="7" fill="#111C2C" stroke="#1E293B" strokeWidth="1" />
            <rect x="146" y="229" width="44" height="6" rx="3" fill="#E50914" />
            <rect x="146" y="244" width="38" height="4.5" rx="2.2" fill="#334155" />
            <rect x="146" y="256" width="48" height="4.5" rx="2.2" fill="#334155" />
            <rect x="146" y="268" width="32" height="4.5" rx="2.2" fill="#334155" />
            <rect x="146" y="280" width="42" height="4.5" rx="2.2" fill="#334155" />
            <rect x="146" y="302" width="50" height="24" rx="5" fill="#0D2824" stroke="#00E5A0" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="156" cy="314" r="3.2" fill="#00E5A0" />
            <rect x="164" y="311.5" width="24" height="4.5" rx="2.2" fill="#00E5A0" fillOpacity="0.7" />

            {/* Main right console panel */}
            <rect x="214" y="218" width="178" height="64" rx="7" fill="#0F1826" stroke="#1E293B" strokeWidth="1" />
            {/* Mini network graph inside laptop screen */}
            <path d="M234 256L266 238L302 252L338 232L368 248" stroke="#22D3EE" strokeWidth="1.8" strokeOpacity="0.7" fill="none" />
            <circle cx="234" cy="256" r="5" fill="#0F1826" stroke="#00E5A0" strokeWidth="2" />
            <circle cx="266" cy="238" r="5" fill="#0F1826" stroke="#22D3EE" strokeWidth="2" />
            <circle cx="302" cy="252" r="6" fill="#E50914" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="338" cy="232" r="5" fill="#0F1826" stroke="#22D3EE" strokeWidth="2" />
            <circle cx="368" cy="248" r="5" fill="#0F1826" stroke="#00E5A0" strokeWidth="2" />
            <text x="225" y="275" fill="#64748B" fontSize="8" className="font-mono">
              TOPOLOGY: LAN_STUDY_01  [LAB]
            </text>

            {/* Bottom terminal snippet inside laptop screen */}
            <rect x="214" y="290" width="178" height="46" rx="7" fill="#090F17" stroke="#1E293B" strokeWidth="1" />
            <text x="224" y="306" fill="#00E5A0" fontSize="8.5" className="font-mono">
              $ whoami
            </text>
            <text x="224" y="318" fill="#E2E8F0" fontSize="8.5" className="font-mono">
              sumit_jangir // student
            </text>
            <text x="224" y="329" fill="#FF2638" fontSize="8" className="font-mono">
              &gt; learn.explore.secure_
            </text>

            {/* Laptop metallic base */}
            <path
              d="M84 362C84 358.6 86.7 356 90 356H440C443.3 356 446 358.6 446 362L438 375C435.8 378.8 431.7 381 427.4 381H102.6C98.3 381 94.2 378.8 92 375L84 362Z"
              fill="url(#heroMetalGrad)"
            />
            <rect x="232" y="356" width="66" height="5" rx="2.5" fill="#64748B" />
          </g>

          {/* Floating dark mini terminal card (bottom-left) */}
          <g className="animate-float-gentle" filter="url(#softShadow)">
            <rect x="44" y="280" width="144" height="72" rx="12" fill="#090F17" stroke="#334155" strokeWidth="1.2" />
            <circle cx="58" cy="295" r="2.7" fill="#E50914" />
            <circle cx="67" cy="295" r="2.7" fill="#64748B" />
            <circle cx="76" cy="295" r="2.7" fill="#00E5A0" />
            <text x="56" y="316" fill="#00E5A0" fontSize="9.2" className="font-mono">
              $ nmap -sV lab
            </text>
            <text x="56" y="330" fill="#94A3B8" fontSize="8.5" className="font-mono">
              22/tcp open ssh
            </text>
            <text x="56" y="342" fill="#22D3EE" fontSize="8.5" className="font-mono">
              80/tcp open http
            </text>
          </g>

          {/* Floating digital shield emblem (top-left of laptop) */}
          <g className="animate-float-slow" transform="translate(342 104)" filter="url(#softShadow)">
            <path
              d="M44 4L80 18V46C80 69.5 64.5 87.5 44 96C23.5 87.5 8 69.5 8 46V18L44 4Z"
              fill="url(#shieldGlass)"
              stroke="#E50914"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M44 16L69 25.5V45.5C69 62.3 58 75.5 44 82C30 75.5 19 62.3 19 45.5V25.5L44 16Z"
              fill="#090F17"
            />
            {/* Keyhole / lock glyph */}
            <rect x="34" y="45" width="20" height="16" rx="4" fill="#E50914" />
            <path
              d="M38.5 45V39.5C38.5 36.4 40.9 34 44 34C47.1 34 49.5 36.4 49.5 39.5V45"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="44" cy="52.5" r="2.2" fill="#FFFFFF" />
          </g>
        </svg>

        {/* Floating HTML glass/surface badges for crisp typography */}
        <div className="surface-float rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 absolute top-[2%] left-[0%] sm:left-[1%] animate-float-gentle">
          <span className="w-8 h-8 rounded-xl bg-[#E50914]/10 text-[#E50914] flex items-center justify-center shrink-0">
            <Radar className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[12px] font-bold text-ink leading-tight">Network Security</p>
            <p className="text-[10px] text-body">TCP/IP &amp; Reconnaissance</p>
          </div>
        </div>

        <div className="surface-float rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 absolute bottom-[4%] right-[0%] sm:right-[2%] animate-float-slow">
          <span className="w-8 h-8 rounded-xl bg-[#090F17] dark:bg-[#E50914] text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </span>
          <div>
            <p className="text-[12px] font-bold text-ink leading-tight">Cybersecurity Learner</p>
            <p className="text-[10px] text-body">NICDAI &bull; JNU Jaipur</p>
          </div>
        </div>

        <div className="hidden sm:flex surface-float rounded-xl px-3 py-1.5 items-center gap-2 absolute top-[39%] -left-3 animate-float-slow">
          <Terminal className="w-3.5 h-3.5 text-[#E50914]" />
          <span className="text-[11px] font-semibold text-ink">Ethical Hacking</span>
        </div>

        <div className="hidden sm:flex surface-float rounded-xl px-3 py-1.5 items-center gap-2 absolute bottom-[32%] -right-3 animate-float-gentle">
          <Lock className="w-3.5 h-3.5 text-[#00B881] dark:text-[#00E5A0]" />
          <span className="text-[11px] font-semibold text-ink">System Analysis</span>
        </div>
      </div>
    </div>
  );
};

/**
 * About Me Asymmetrical Cybersecurity Workstation Illustration
 * Echoes the reference image's organic rounded frame + red geometric backdrop accent
 * without using any personal photograph.
 */
export const AboutCyberIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-[460px] mx-auto select-none">
      {/* Handwritten annotation top-left matching reference composition */}
      <div
        className="hidden sm:flex flex-col items-start absolute -top-6 -left-3 z-20 -rotate-[11deg] pointer-events-none"
        aria-hidden="true"
      >
        <span className="font-script text-[25px] leading-[1.02] font-semibold text-ink">
          Curious Mind,
          <br />
          Secure Future
        </span>
        <svg viewBox="0 0 64 28" className="w-14 h-7 ml-8 mt-0.5 text-[#E50914]" fill="none">
          <path
            d="M4 6C24 10 42 16 54 22"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M44 23L55 22.5L51 12.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Crimson-red rounded geometric shape peaking behind right side */}
      <div
        className="absolute top-[18%] -right-4 sm:-right-6 w-[56%] h-[68%] rounded-[38px] bg-gradient-to-br from-[#FF2638] via-[#E50914] to-[#B80012] rotate-[12deg] shadow-[0_20px_45px_-18px_rgba(229,9,20,0.5)]"
        aria-hidden="true"
      />

      {/* Organic asymmetrical rounded container holding bespoke desk/lab SVG */}
      <div
        className="relative z-10 overflow-hidden bg-[#0C1420] border border-gray-200/80 dark:border-white/10 shadow-[0_24px_60px_-20px_rgba(9,15,23,0.32)]"
        style={{ borderRadius: '44% 56% 42% 58% / 28% 36% 64% 72%' }}
      >
        <svg
          viewBox="0 0 480 420"
          fill="none"
          className="w-full h-auto block"
          role="img"
          aria-label="Custom illustration of a cybersecurity study desk with a terminal laptop, network topology chart, and security shield badge"
        >
          <defs>
            <linearGradient id="aboutBgGrad" x1="0" y1="0" x2="480" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#141F30" />
              <stop offset="60%" stopColor="#0D1522" />
              <stop offset="100%" stopColor="#090F17" />
            </linearGradient>
            <radialGradient id="deskLampGlow" cx="0.82" cy="0.24" r="0.5">
              <stop offset="0%" stopColor="#E50914" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#E50914" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="480" height="420" fill="url(#aboutBgGrad)" />
          <rect width="480" height="420" fill="url(#deskLampGlow)" />

          {/* Subtle wall grid */}
          <g stroke="#FFFFFF" strokeOpacity="0.045" strokeWidth="1">
            <line x1="60" y1="0" x2="60" y2="310" />
            <line x1="140" y1="0" x2="140" y2="310" />
            <line x1="220" y1="0" x2="220" y2="310" />
            <line x1="300" y1="0" x2="300" y2="310" />
            <line x1="380" y1="0" x2="380" y2="310" />
            <line x1="0" y1="80" x2="480" y2="80" />
            <line x1="0" y1="160" x2="480" y2="160" />
            <line x1="0" y1="240" x2="480" y2="240" />
          </g>

          {/* Wall-mounted network topology diagram board */}
          <g>
            <rect x="64" y="48" width="214" height="126" rx="14" fill="#111C2D" stroke="#243249" strokeWidth="1.5" />
            <text x="80" y="72" fill="#94A3B8" fontSize="9.5" className="font-mono" fontWeight="600">
              NETWORK_TOPOLOGY.PKT
            </text>
            <circle cx="258" cy="68" r="3.5" fill="#E50914" />
            {/* Topology edges */}
            <path d="M172 95L114 134M172 95L172 142M172 95L230 134" stroke="#22D3EE" strokeWidth="1.8" strokeOpacity="0.7" />
            <path d="M114 134L172 142L230 134" stroke="#334155" strokeWidth="1.4" strokeDasharray="4 4" />
            {/* Router & node glyphs */}
            <circle cx="172" cy="95" r="14" fill="#E50914" fillOpacity="0.18" stroke="#E50914" strokeWidth="2" />
            <circle cx="172" cy="95" r="4.5" fill="#FFFFFF" />
            <rect x="100" y="124" width="28" height="22" rx="5" fill="#18273D" stroke="#00E5A0" strokeWidth="1.5" />
            <rect x="158" y="132" width="28" height="22" rx="5" fill="#18273D" stroke="#22D3EE" strokeWidth="1.5" />
            <rect x="216" y="124" width="28" height="22" rx="5" fill="#18273D" stroke="#00E5A0" strokeWidth="1.5" />
            <text x="95" y="160" fill="#64748B" fontSize="7.5" className="font-mono">LAN-01</text>
            <text x="156" y="166" fill="#64748B" fontSize="7.5" className="font-mono">SW-CORE</text>
            <text x="214" y="160" fill="#64748B" fontSize="7.5" className="font-mono">WAN-R2</text>
          </g>

          {/* Floating shield plaque upper-right */}
          <g transform="translate(328 66)">
            <rect width="88" height="106" rx="16" fill="#152033" stroke="#E50914" strokeOpacity="0.45" strokeWidth="1.5" />
            <path
              d="M44 20L68 29V48C68 63 57.5 74.5 44 80C30.5 74.5 20 63 20 48V29L44 20Z"
              fill="#E50914"
              fillOpacity="0.18"
              stroke="#FF2638"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M36 49L41.5 54.5L53 42"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="22" y="95" fill="#CBD5E1" fontSize="8" className="font-mono">
              DEFENSE
            </text>
          </g>

          {/* Minimal desk surface */}
          <rect x="0" y="310" width="480" height="110" fill="#182334" />
          <line x1="0" y1="310" x2="480" y2="310" stroke="#334155" strokeWidth="2" />

          {/* Abstract desk mug */}
          <g transform="translate(370 264)">
            <rect x="0" y="10" width="38" height="42" rx="6" fill="#E50914" />
            <path d="M38 20H45C49 20 51 23 51 27C51 31 49 34 45 34H38" stroke="#E50914" strokeWidth="5" fill="none" />
            <path d="M12 4C12 0 16 -2 16 -6" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.45" />
            <path d="M24 6C24 2 28 0 28 -4" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.35" />
          </g>

          {/* Foreground workstation laptop */}
          <g transform="translate(116 196)">
            {/* Lid */}
            <rect x="0" y="0" width="234" height="122" rx="12" fill="#0B1320" stroke="#475569" strokeWidth="2.5" />
            <rect x="10" y="12" width="214" height="98" rx="6" fill="#070C14" />
            {/* Terminal header */}
            <circle cx="24" cy="24" r="3" fill="#FF5F56" />
            <circle cx="34" cy="24" r="3" fill="#FFBD2E" />
            <circle cx="44" cy="24" r="3" fill="#27C93F" />
            <text x="58" y="27" fill="#64748B" fontSize="8.5" className="font-mono">
              kali@cyberlab:~
            </text>
            {/* Terminal content */}
            <text x="22" y="47" fill="#00E5A0" fontSize="9.2" className="font-mono">
              $ ls ~/learning-labs
            </text>
            <text x="22" y="63" fill="#CBD5E1" fontSize="8.8" className="font-mono">
              lan-design/  wan-sim/
            </text>
            <text x="22" y="77" fill="#CBD5E1" fontSize="8.8" className="font-mono">
              nmap-notes/  cve-study/
            </text>
            <text x="22" y="95" fill="#FF2638" fontSize="9" className="font-mono">
              $ status: growing daily_
            </text>
            {/* Base */}
            <path d="M-24 122H258L248 134H-14L-24 122Z" fill="#CBD5E1" />
            <rect x="92" y="122" width="50" height="4" rx="2" fill="#64748B" />
          </g>
        </svg>
      </div>

      {/* Floating white/dark card echoing the reference "3+" card, with authentic learner label */}
      <div className="surface-float rounded-2xl px-4 py-3.5 flex items-center gap-3.5 absolute -bottom-4 left-2 sm:-left-4 z-20 max-w-[260px]">
        <span className="w-11 h-11 rounded-xl bg-[#E50914] text-white flex items-center justify-center shrink-0 shadow-[0_8px_20px_-6px_rgba(229,9,20,0.55)]">
          <ShieldCheck className="w-5 h-5" />
        </span>
        <div>
          <p className="font-heading font-bold text-[15px] text-ink leading-tight">
            Cybersecurity Learner
          </p>
          <p className="text-[12px] text-body mt-0.5">
            Focused on Practical Skills
          </p>
        </div>
      </div>
    </div>
  );
};
