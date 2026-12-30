import React from 'react';
import { type ProjectThumbnailId } from '../data/portfolio';

interface ProjectThumbnailProps {
  type: ProjectThumbnailId;
  className?: string;
}

/**
 * Custom vector project thumbnails — visually complete, zero external image dependencies.
 * Clearly represent conceptual lab diagrams / fictional demonstration data.
 */
export const ProjectThumbnail: React.FC<ProjectThumbnailProps> = ({
  type,
  className = '',
}) => {
  switch (type) {
    case 'lan':
      return (
        <svg
          viewBox="0 0 400 250"
          fill="none"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label="Illustrative LAN network topology diagram showing a router, switch, and connected workstations"
        >
          <defs>
            <linearGradient id="lanBg" x1="0" y1="0" x2="400" y2="250" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#E9EEF5" />
            </linearGradient>
          </defs>
          <rect width="400" height="250" fill="url(#lanBg)" />
          {/* Blueprint dots */}
          <g fill="#94A3B8" fillOpacity="0.28">
            <circle cx="32" cy="30" r="1.6" />
            <circle cx="64" cy="30" r="1.6" />
            <circle cx="96" cy="30" r="1.6" />
            <circle cx="304" cy="220" r="1.6" />
            <circle cx="336" cy="220" r="1.6" />
            <circle cx="368" cy="220" r="1.6" />
          </g>

          {/* Subtle subnet ring */}
          <rect
            x="40"
            y="108"
            width="320"
            height="112"
            rx="16"
            fill="#FFFFFF"
            fillOpacity="0.72"
            stroke="#CBD5E1"
            strokeDasharray="5 5"
            strokeWidth="1.4"
          />
          <text x="54" y="126" fill="#64748B" fontSize="8" className="font-mono" fontWeight="700">
            SUBNET
          </text>
          <text x="54" y="138" fill="#475569" fontSize="8.5" className="font-mono" fontWeight="600">
            192.168.10.0/24
          </text>

          {/* Edges */}
          <line x1="200" y1="62" x2="200" y2="124" stroke="#E50914" strokeWidth="2.4" />
          <path d="M200 144L104 182M200 144L200 182M200 144L296 182" stroke="#1E293B" strokeWidth="2" />

          {/* Active link indicator dots */}
          <circle cx="200" cy="92" r="4" fill="#E50914" />
          <circle cx="152" cy="163" r="3" fill="#00B881" />
          <circle cx="200" cy="163" r="3" fill="#00B881" />
          <circle cx="248" cy="163" r="3" fill="#00B881" />

          {/* Router node */}
          <g transform="translate(166 24)">
            <rect width="68" height="38" rx="19" fill="#090F17" />
            <path d="M20 19H48M34 10V28" stroke="#E50914" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="34" cy="19" r="3.5" fill="#FFFFFF" />
          </g>
          <text x="244" y="47" fill="#101218" fontSize="9.5" className="font-mono" fontWeight="700">
            R1 GATEWAY
          </text>

          {/* Central Switch */}
          <g transform="translate(154 118)">
            <rect width="92" height="32" rx="8" fill="#1E293B" />
            <rect x="12" y="12" width="10" height="8" rx="2" fill="#00E5A0" />
            <rect x="28" y="12" width="10" height="8" rx="2" fill="#00E5A0" />
            <rect x="44" y="12" width="10" height="8" rx="2" fill="#22D3EE" />
            <rect x="60" y="12" width="10" height="8" rx="2" fill="#00E5A0" />
            <circle cx="80" cy="16" r="2.5" fill="#E50914" />
          </g>

          {/* Three Workstations */}
          {[
            { x: 74, label: 'PC-01', ip: '.10' },
            { x: 170, label: 'PC-02', ip: '.11' },
            { x: 266, label: 'PC-03', ip: '.12' },
          ].map((pc) => (
            <g key={pc.label} transform={`translate(${pc.x} 170)`}>
              <rect width="60" height="36" rx="6" fill="#FFFFFF" stroke="#101218" strokeWidth="1.8" />
              <rect x="6" y="6" width="48" height="20" rx="2.5" fill="#0F172A" />
              <rect x="12" y="11" width="22" height="3" rx="1.5" fill="#00E5A0" />
              <rect x="12" y="17" width="32" height="2.5" rx="1.2" fill="#475569" />
              <text x="30" y="47" textAnchor="middle" fill="#334155" fontSize="8.5" className="font-mono" fontWeight="600">
                {pc.label} ({pc.ip})
              </text>
            </g>
          ))}

          {/* Illustrative badge */}
          <rect x="14" y="14" width="90" height="20" rx="10" fill="#101218" fillOpacity="0.88" />
          <text x="59" y="27.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" className="font-mono" fontWeight="600">
            LAN DIAGRAM
          </text>
        </svg>
      );

    case 'wan':
      return (
        <svg
          viewBox="0 0 400 250"
          fill="none"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label="Illustrative WAN network simulation diagram showing multiple interconnected sites through a central routing cloud"
        >
          <defs>
            <linearGradient id="wanBg" x1="0" y1="0" x2="400" y2="250" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0C1524" />
              <stop offset="100%" stopColor="#141F33" />
            </linearGradient>
          </defs>
          <rect width="400" height="250" fill="url(#wanBg)" />

          {/* Concentric rings around ISP core */}
          <circle cx="200" cy="126" r="88" stroke="#FFFFFF" strokeOpacity="0.06" strokeDasharray="4 6" />
          <circle cx="200" cy="126" r="136" stroke="#E50914" strokeOpacity="0.16" />

          {/* WAN links */}
          <path d="M84 78L200 126M316 78L200 126M96 188L200 126M304 188L200 126" stroke="#E50914" strokeWidth="2.4" strokeDasharray="6 4" />
          <path d="M84 78L316 78" stroke="#22D3EE" strokeWidth="1.2" strokeOpacity="0.35" />

          {/* Central WAN Core */}
          <g transform="translate(150 96)">
            <rect width="100" height="60" rx="30" fill="#18273E" stroke="#E50914" strokeWidth="2.5" />
            <circle cx="34" cy="30" r="6" fill="#22D3EE" />
            <circle cx="66" cy="30" r="6" fill="#00E5A0" />
            <line x1="40" y1="30" x2="60" y2="30" stroke="#FFFFFF" strokeWidth="2" />
            <text x="50" y="48" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" className="font-mono" fontWeight="600">
              WAN CORE
            </text>
          </g>

          {/* Four Site Nodes */}
          {[
            { x: 40, y: 50, title: 'SITE A', sub: '10.1.0.0/24', color: '#00E5A0' },
            { x: 274, y: 50, title: 'SITE B', sub: '10.2.0.0/24', color: '#22D3EE' },
            { x: 46, y: 168, title: 'BRANCH C', sub: '10.3.0.0/24', color: '#22D3EE' },
            { x: 268, y: 168, title: 'BRANCH D', sub: '10.4.0.0/24', color: '#00E5A0' },
          ].map((site) => (
            <g key={site.title} transform={`translate(${site.x} ${site.y})`}>
              <rect width="86" height="46" rx="10" fill="#0B1320" stroke="#334155" strokeWidth="1.5" />
              <circle cx="15" cy="17" r="4" fill={site.color} />
              <text x="26" y="20" fill="#F8FAFC" fontSize="9.5" className="font-mono" fontWeight="700">
                {site.title}
              </text>
              <text x="15" y="36" fill="#94A3B8" fontSize="8.2" className="font-mono">
                {site.sub}
              </text>
            </g>
          ))}

          {/* Label badge */}
          <rect x="14" y="14" width="96" height="20" rx="10" fill="#E50914" />
          <text x="62" y="27.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" className="font-mono" fontWeight="700">
            WAN CONCEPT
          </text>
        </svg>
      );

    case 'nmap':
      return (
        <svg
          viewBox="0 0 400 250"
          fill="none"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label="Illustrative dark terminal showing fictional Nmap reconnaissance output on a private lab IP address"
        >
          <rect width="400" height="250" fill="#070C14" />
          {/* Terminal window frame */}
          <rect x="20" y="20" width="360" height="210" rx="12" fill="#0B1320" stroke="#243249" strokeWidth="1.5" />
          {/* Top bar */}
          <path d="M20 32C20 25.3 25.3 20 32 20H368C374.7 20 380 25.3 380 32V50H20V32Z" fill="#131E30" />
          <circle cx="38" cy="35" r="4" fill="#FF5F56" />
          <circle cx="52" cy="35" r="4" fill="#FFBD2E" />
          <circle cx="66" cy="35" r="4" fill="#27C93F" />
          <text x="86" y="38.5" fill="#94A3B8" fontSize="9.5" className="font-mono">
            nmap-lab — bash
          </text>

          {/* Terminal lines (RFC 1918 lab demo) */}
          <g className="font-mono" fontSize="10.2">
            <text x="36" y="76" fill="#00E5A0">
              $ nmap -sV 10.0.2.15
            </text>
            <text x="36" y="96" fill="#64748B">
              Starting Nmap (isolated lab demo)
            </text>
            <text x="36" y="116" fill="#CBD5E1">
              Host is up (0.0012s latency).
            </text>
            <text x="36" y="138" fill="#22D3EE" fontWeight="600">
              PORT     STATE  SERVICE   VERSION
            </text>
            <text x="36" y="156" fill="#00E5A0">
              22/tcp   open   ssh       OpenSSH
            </text>
            <text x="36" y="173" fill="#00E5A0">
              80/tcp   open   http      Lab Web
            </text>
            <text x="36" y="190" fill="#94A3B8">
              443/tcp  closed https     —
            </text>
            <text x="36" y="212" fill="#FF2638">
              $ echo &quot;authorized lab only&quot;_
            </text>
          </g>

          {/* Bottom-right demo badge clear of project number overlay */}
          <rect x="282" y="199" width="84" height="18" rx="9" fill="#E50914" fillOpacity="0.22" stroke="#E50914" strokeOpacity="0.65" strokeWidth="1" />
          <text x="324" y="211" textAnchor="middle" fill="#FF858C" fontSize="7.6" className="font-mono" fontWeight="700">
            DEMO DATA
          </text>
        </svg>
      );

    case 'kali':
      return (
        <svg
          viewBox="0 0 400 250"
          fill="none"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label="Illustrative Kali Linux cybersecurity workstation interface with layered terminal panels and security shield graphic"
        >
          <defs>
            <linearGradient id="kaliBg" x1="0" y1="0" x2="400" y2="250" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0E1420" />
              <stop offset="100%" stopColor="#1B1320" />
            </linearGradient>
          </defs>
          <rect width="400" height="250" fill="url(#kaliBg)" />

          {/* Subtle crimson glow */}
          <circle cx="320" cy="60" r="95" fill="#E50914" fillOpacity="0.16" />

          {/* Back panel */}
          <rect x="30" y="28" width="236" height="148" rx="10" fill="#0B1320" stroke="#293548" strokeWidth="1.5" />
          <rect x="30" y="28" width="236" height="22" rx="10" fill="#152033" />
          <rect x="30" y="42" width="236" height="8" fill="#152033" />
          <circle cx="44" cy="39" r="3" fill="#FF5F56" />
          <circle cx="55" cy="39" r="3" fill="#FFBD2E" />
          <circle cx="66" cy="39" r="3" fill="#27C93F" />
          <text x="80" y="42" fill="#94A3B8" fontSize="8.5" className="font-mono">
            kali-linux — lab-shell
          </text>
          <g className="font-mono" fontSize="9.5">
            <text x="44" y="72" fill="#00E5A0">$ uname -a</text>
            <text x="44" y="88" fill="#CBD5E1">Linux cyberlab 6.x x86_64</text>
            <text x="44" y="109" fill="#00E5A0">$ ls /opt/study-tools</text>
            <text x="44" y="125" fill="#22D3EE">nmap  hping3  metasploit</text>
            <text x="44" y="146" fill="#FF2638">$ mode: learning_lab</text>
          </g>

          {/* Shield widget top-right */}
          <g transform="translate(292 34)">
            <rect width="78" height="86" rx="14" fill="#131D2D" stroke="#E50914" strokeOpacity="0.55" strokeWidth="1.5" />
            <path
              d="M39 14L61 22V39C61 52.2 51.5 62.6 39 67.5C26.5 62.6 17 52.2 17 39V22L39 14Z"
              fill="#E50914"
              fillOpacity="0.22"
              stroke="#FF2638"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M32 40L37 45L47 34" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <text x="39" y="78" textAnchor="middle" fill="#CBD5E1" fontSize="7.5" className="font-mono">
              LAB SEC
            </text>
          </g>

          {/* Foreground floating card */}
          <g transform="translate(132 142)">
            <rect width="238" height="82" rx="11" fill="#090F17" stroke="#334155" strokeWidth="1.5" />
            <text x="16" y="24" fill="#E50914" fontSize="8.5" className="font-mono" fontWeight="700">
              CHECKLIST // FUNDAMENTALS
            </text>
            <circle cx="20" cy="42" r="3" fill="#00E5A0" />
            <text x="30" y="45" fill="#E2E8F0" fontSize="9" className="font-mono">
              Linux CLI &amp; Permissions
            </text>
            <circle cx="20" cy="59" r="3" fill="#22D3EE" />
            <text x="30" y="62" fill="#E2E8F0" fontSize="9" className="font-mono">
              CVE &amp; Metadata Awareness
            </text>
          </g>

          {/* Mockup label */}
          <rect x="30" y="198" width="88" height="20" rx="10" fill="#101218" stroke="#334155" strokeWidth="1" />
          <text x="74" y="211.5" textAnchor="middle" fill="#CBD5E1" fontSize="7.8" className="font-mono" fontWeight="600">
            LAB MOCKUP
          </text>
        </svg>
      );
  }
};
