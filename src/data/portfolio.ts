export type LearningStatus =
  | 'Currently Learning'
  | 'Foundational Knowledge'
  | 'Practical Lab Exposure';

export type SkillCategoryId =
  | 'all'
  | 'network-security'
  | 'security-tools'
  | 'cybersecurity-knowledge'
  | 'networking-simulation';

export type ProjectThumbnailId = 'lan' | 'wan' | 'nmap' | 'kali';

export interface SocialLinkConfig {
  id: 'linkedin' | 'github' | 'email';
  label: string;
  url: string | null;
  displayValue: string;
  note: string;
}

export interface OverviewSkill {
  id: string;
  name: string;
  shortDesc: string;
  status: LearningStatus;
  iconKey: 'radar' | 'terminal' | 'shield' | 'network';
  accentBarWidth: string; // Decorative visual rhythm only (NOT a proficiency rating)
}

export interface DetailedSkill {
  id: string;
  name: string;
  category: Exclude<SkillCategoryId, 'all'>;
  status: LearningStatus;
  summary: string;
  details: string;
  tags: string[];
  iconKey:
    | 'radar'
    | 'activity'
    | 'globe'
    | 'server'
    | 'plug'
    | 'layers'
    | 'network'
    | 'search'
    | 'terminal'
    | 'shield-alert'
    | 'code'
    | 'wrench'
    | 'file-warning'
    | 'file-search'
    | 'eye-off'
    | 'clipboard-check'
    | 'lock'
    | 'router'
    | 'git-branch'
    | 'workflow'
    | 'share-2'
    | 'sliders';
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  number: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortSubtitle: string;
  description: string;
  thumbnail: ProjectThumbnailId;
  projectType: string;
  tags: string[];
  objective: string;
  keyConcepts: string[];
  learningOutcomes: string[];
  disclaimer: string;
  githubUrl: string | null;
  liveDemoUrl: string | null;
}

export interface EducationItem {
  id: string;
  kind: 'education' | 'training';
  title: string;
  institution: string;
  location?: string;
  status: string;
  summary: string;
  focusAreas: string[];
}

export const SITE_CONFIG = {
  fullName: 'Sumit Kumar Jangir',
  brandName: 'SUMIT JANGIR',
  shortBrand: 'Sumit Jangir',
  firstName: 'Sumit Kumar',
  lastName: 'Jangir',
  profession: 'Cybersecurity Student',
  secondaryTitle: 'Aspiring Cybersecurity Professional',
  tagline: 'Built with curiosity. Driven by cybersecurity.',
  footerCredit: 'Designed & Built by Sumit Kumar Jangir',
  location: 'Kotputli, Rajasthan, India',
  university: 'Jaipur National University (JNU), Jaipur',
  degree: 'Bachelor of Computer Applications (BCA)',
  trainingProgram: 'Cybersecurity Professional Course',
  trainingInstitute: 'National Institute of Cyber Defense & AI (NICDAI)',
  interests: [
    'Cybersecurity',
    'Ethical Hacking',
    'Network Security',
    'Vulnerability Analysis',
    'Computer Networking',
  ],
  heroDescription:
    'Exploring the digital world, understanding vulnerabilities, and building a safer cyberspace through continuous learning and practical cybersecurity knowledge.',
  aboutSubtitle: 'Cybersecurity Student & Technology Enthusiast',
  aboutParagraphs: [
    "Hello! I'm Sumit Kumar Jangir, a BCA student at Jaipur National University (JNU), Jaipur, from Kotputli, Rajasthan.",
    "I'm passionate about cybersecurity, ethical hacking, networking and digital security. Alongside my academic studies, I'm pursuing a Cybersecurity Professional Course from NICDAI to develop practical knowledge and technical skills.",
    'I have been exploring tools and technologies such as Nmap, Kali Linux, Hping3, Metasploit, CVE analysis, metadata analysis and Cisco Packet Tracer.',
    'I enjoy learning how computer networks work, understanding security vulnerabilities and building practical networking projects involving LAN and WAN architectures.',
    'My goal is to continuously improve my cybersecurity knowledge and grow into a skilled cybersecurity professional.',
  ],
  aboutHighlights: [
    { label: 'BCA', subtitle: 'Academic Programme' },
    { label: 'NICDAI', subtitle: 'Professional Training' },
    { label: 'Cybersecurity', subtitle: 'Career Focus' },
  ],
  // Set cvUrl to a real file path (e.g. '/Sumit_Kumar_Jangir_CV.pdf') once available.
  cv: {
    isAvailable: false,
    url: null as string | null,
    fileName: 'Sumit_Kumar_Jangir_CV.pdf',
  },
  // Configure a real endpoint (e.g. Formspree / custom backend API) to enable live submissions.
  contactFormEndpoint: null as string | null,
  socials: [
    {
      id: 'email',
      label: 'Email',
      url: null,
      displayValue: 'Not yet provided',
      note: 'Email address will be added once configured.',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: null,
      displayValue: 'Not yet provided',
      note: 'LinkedIn profile link will be added once configured.',
    },
    {
      id: 'github',
      label: 'GitHub',
      url: null,
      displayValue: 'Not yet provided',
      note: 'GitHub profile link will be added once configured.',
    },
  ] as SocialLinkConfig[],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const OVERVIEW_SKILLS: OverviewSkill[] = [
  {
    id: 'ov-nmap',
    name: 'Nmap',
    shortDesc: 'Network Scanning & Reconnaissance',
    status: 'Practical Lab Exposure',
    iconKey: 'radar',
    accentBarWidth: '68%',
  },
  {
    id: 'ov-kali',
    name: 'Kali Linux',
    shortDesc: 'Linux & Security Tools',
    status: 'Currently Learning',
    iconKey: 'terminal',
    accentBarWidth: '76%',
  },
  {
    id: 'ov-metasploit',
    name: 'Metasploit',
    shortDesc: 'Security Testing Fundamentals',
    status: 'Foundational Knowledge',
    iconKey: 'shield',
    accentBarWidth: '58%',
  },
  {
    id: 'ov-packet-tracer',
    name: 'Cisco Packet Tracer',
    shortDesc: 'Network Simulation & Configuration',
    status: 'Practical Lab Exposure',
    iconKey: 'network',
    accentBarWidth: '72%',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'network-security',
    number: '01',
    title: 'Network Security',
    description:
      'Core protocols, addressing architectures, and authorized reconnaissance concepts.',
  },
  {
    id: 'security-tools',
    number: '02',
    title: 'Security Tools',
    description:
      'Hands-on exploration of Linux environments and industry-standard security lab utilities.',
  },
  {
    id: 'cybersecurity-knowledge',
    number: '03',
    title: 'Cybersecurity Knowledge',
    description:
      'Understanding vulnerabilities, digital hygiene, metadata footprints, and security awareness.',
  },
  {
    id: 'networking-simulation',
    number: '04',
    title: 'Networking & Simulation',
    description:
      'Designing, configuring, and simulating LAN and WAN topologies inside Cisco Packet Tracer.',
  },
];

export const DETAILED_SKILLS: DetailedSkill[] = [
  // Category 01 — Network Security
  {
    id: 'sk-nmap',
    name: 'Nmap',
    category: 'network-security',
    status: 'Practical Lab Exposure',
    summary: 'Host discovery, port scanning, and service detection in authorized lab setups.',
    details:
      'Practicing common Nmap scan modes such as TCP connect, SYN discovery, version detection (-sV), and output review exclusively against authorized virtual lab machines.',
    tags: ['Reconnaissance', 'Lab Practice'],
    iconKey: 'radar',
  },
  {
    id: 'sk-hping3',
    name: 'Hping3',
    category: 'network-security',
    status: 'Currently Learning',
    summary: 'Packet crafting and TCP/IP probing utility for understanding network behavior.',
    details:
      'Learning how custom TCP, UDP, and ICMP packets interact with hosts and firewalls in controlled educational network environments.',
    tags: ['Packet Analysis', 'TCP/IP'],
    iconKey: 'activity',
  },
  {
    id: 'sk-tcpip',
    name: 'TCP/IP',
    category: 'network-security',
    status: 'Foundational Knowledge',
    summary: 'Understanding layered communication, handshakes, and packet encapsulation.',
    details:
      'Studying the TCP/IP suite and OSI model mapping, three-way handshakes, subnetting basics, and how data travels across local and wide-area networks.',
    tags: ['Core Protocol', 'Architecture'],
    iconKey: 'layers',
  },
  {
    id: 'sk-dns',
    name: 'DNS',
    category: 'network-security',
    status: 'Foundational Knowledge',
    summary: 'Domain name resolution lifecycle, record types, and lookup fundamentals.',
    details:
      'Exploring A, AAAA, MX, CNAME, and NS records along with how recursive and authoritative resolvers translate hostnames to IP addresses.',
    tags: ['Name Resolution', 'Protocols'],
    iconKey: 'globe',
  },
  {
    id: 'sk-ports',
    name: 'Ports and Protocols',
    category: 'network-security',
    status: 'Foundational Knowledge',
    summary: 'Identifying well-known service ports and how network protocols operate.',
    details:
      'Reviewing standard ports such as HTTP (80), HTTPS (443), SSH (22), DNS (53), FTP (21), and DHCP (67/68) to interpret scan results accurately.',
    tags: ['Services', 'Networking'],
    iconKey: 'plug',
  },
  {
    id: 'sk-net-fundamentals',
    name: 'Networking Fundamentals',
    category: 'network-security',
    status: 'Foundational Knowledge',
    summary: 'IP addressing, routing, switching, gateways, and client-server communication.',
    details:
      'Building a strong baseline across IPv4 addressing, private RFC 1918 ranges, default gateways, ARP, NAT, and basic network troubleshooting.',
    tags: ['IPv4', 'Fundamentals'],
    iconKey: 'server',
  },
  {
    id: 'sk-lan-wan',
    name: 'LAN & WAN Architecture',
    category: 'network-security',
    status: 'Practical Lab Exposure',
    summary: 'Structural differences and interconnections between local and wide area networks.',
    details:
      'Modeling star and multi-site topologies to understand switching within LAN segments and routing across interconnected WAN links.',
    tags: ['Topology', 'Infrastructure'],
    iconKey: 'network',
  },
  {
    id: 'sk-recon',
    name: 'Network Reconnaissance',
    category: 'network-security',
    status: 'Currently Learning',
    summary: 'Structured information-gathering methodology for authorized security assessments.',
    details:
      'Learning passive and active discovery fundamentals to map hosts, open services, and basic network exposure responsibly inside study labs.',
    tags: ['Methodology', 'Discovery'],
    iconKey: 'search',
  },

  // Category 02 — Security Tools
  {
    id: 'sk-kali',
    name: 'Kali Linux',
    category: 'security-tools',
    status: 'Currently Learning',
    summary: 'Primary Linux environment used for practicing cybersecurity lab exercises.',
    details:
      'Getting comfortable navigating Kali Linux, managing packages, configuring lab interfaces, and exploring built-in educational security tools.',
    tags: ['Linux', 'Security OS'],
    iconKey: 'terminal',
  },
  {
    id: 'sk-metasploit',
    name: 'Metasploit Framework',
    category: 'security-tools',
    status: 'Foundational Knowledge',
    summary: 'Learning framework structure, modules, and controlled lab workflow basics.',
    details:
      'Studying the concepts behind auxiliary modules, search commands, workspace organization, and safe validation practices in isolated training labs.',
    tags: ['Security Testing', 'Labs'],
    iconKey: 'shield-alert',
  },
  {
    id: 'sk-linux-cli',
    name: 'Linux Command Line',
    category: 'security-tools',
    status: 'Practical Lab Exposure',
    summary: 'Everyday shell navigation, file permissions, processes, and networking commands.',
    details:
      'Practicing commands for directory traversal, permissions (`chmod`, `chown`), text filtering (`grep`), networking (`ip`, `ping`, `netstat`/`ss`), and process inspection.',
    tags: ['Bash', 'CLI'],
    iconKey: 'code',
  },
  {
    id: 'sk-net-tools',
    name: 'Network Testing Tools',
    category: 'security-tools',
    status: 'Currently Learning',
    summary: 'Diagnostic and probing utilities used to verify connectivity and topology behavior.',
    details:
      'Combining utilities like `ping`, `traceroute`, `nmap`, `hping3`, and DNS lookup commands to inspect latency, reachability, and service status.',
    tags: ['Diagnostics', 'Lab Utilities'],
    iconKey: 'wrench',
  },

  // Category 03 — Cybersecurity Knowledge
  {
    id: 'sk-cve',
    name: 'CVE — Common Vulnerabilities and Exposures',
    category: 'cybersecurity-knowledge',
    status: 'Foundational Knowledge',
    summary: 'Reading public vulnerability identifiers, descriptions, and severity context.',
    details:
      'Learning how standardized CVE IDs organize publicly disclosed security flaws and help defenders track affected software versions and remediation guidance.',
    tags: ['Vulnerabilities', 'Standards'],
    iconKey: 'file-warning',
  },
  {
    id: 'sk-metadata',
    name: 'Metadata Analysis',
    category: 'cybersecurity-knowledge',
    status: 'Currently Learning',
    summary: 'Understanding hidden properties embedded in documents and media files.',
    details:
      'Studying what EXIF and document metadata can inadvertently reveal (software versions, timestamps, author fields) and why metadata hygiene matters.',
    tags: ['OSINT Basics', 'Privacy'],
    iconKey: 'file-search',
  },
  {
    id: 'sk-darkweb',
    name: 'Dark Web Awareness',
    category: 'cybersecurity-knowledge',
    status: 'Foundational Knowledge',
    summary: 'Conceptual understanding of surface, deep, and dark web terminology.',
    details:
      'Learning the architectural differences between indexed web pages, authenticated deep-web portals, overlay networks, and safe cybersecurity awareness practices.',
    tags: ['Awareness', 'Concepts'],
    iconKey: 'eye-off',
  },
  {
    id: 'sk-vuln-assess',
    name: 'Basic Vulnerability Assessment',
    category: 'cybersecurity-knowledge',
    status: 'Currently Learning',
    summary: 'Introductory steps for spotting misconfigurations and documenting findings.',
    details:
      'Connecting asset discovery, open-port inspection, and CVE lookup fundamentals to understand how organizations prioritize basic security improvements.',
    tags: ['Assessment', 'Risk Basics'],
    iconKey: 'clipboard-check',
  },
  {
    id: 'sk-sec-fundamentals',
    name: 'Security Fundamentals',
    category: 'cybersecurity-knowledge',
    status: 'Foundational Knowledge',
    summary: 'Core principles including confidentiality, integrity, availability, and ethics.',
    details:
      'Grounding every technical exercise in the CIA triad, least privilege, defense in depth, and strict adherence to ethical and authorized testing rules.',
    tags: ['CIA Triad', 'Ethics'],
    iconKey: 'lock',
  },

  // Category 04 — Networking & Simulation
  {
    id: 'sk-cpt',
    name: 'Cisco Packet Tracer',
    category: 'networking-simulation',
    status: 'Practical Lab Exposure',
    summary: 'Interactive simulation environment for modeling and testing computer networks.',
    details:
      'Building virtual topologies with PCs, switches, and routers to validate IP plans, packet flow, and connectivity visually before touching physical gear.',
    tags: ['Simulation', 'Cisco'],
    iconKey: 'router',
  },
  {
    id: 'sk-topology',
    name: 'Network Topology Design',
    category: 'networking-simulation',
    status: 'Practical Lab Exposure',
    summary: 'Planning structured, easy-to-troubleshoot device layouts and cable links.',
    details:
      'Sketching logical and physical layouts, segmenting workstations cleanly, and documenting IP addressing schemes for clarity.',
    tags: ['Design', 'Architecture'],
    iconKey: 'git-branch',
  },
  {
    id: 'sk-lan-impl',
    name: 'LAN Implementation',
    category: 'networking-simulation',
    status: 'Practical Lab Exposure',
    summary: 'Connecting switches and end devices with proper local IPv4 addressing.',
    details:
      'Setting up simulated office/lab LANs, verifying switch connectivity, configuring default gateways, and testing end-to-end ping reachability.',
    tags: ['LAN', 'Switching'],
    iconKey: 'workflow',
  },
  {
    id: 'sk-wan-sim',
    name: 'WAN Simulation',
    category: 'networking-simulation',
    status: 'Currently Learning',
    summary: 'Linking separate simulated sites using routers and inter-network paths.',
    details:
      'Practicing multi-network routing concepts so isolated branch LANs can exchange packets reliably across router-to-router WAN links.',
    tags: ['WAN', 'Routing'],
    iconKey: 'share-2',
  },
  {
    id: 'sk-net-config',
    name: 'Network Configuration',
    category: 'networking-simulation',
    status: 'Currently Learning',
    summary: 'Applying interface IP settings, subnet masks, gateways, and connectivity checks.',
    details:
      'Using Packet Tracer device panels and introductory router CLI commands to configure interfaces and verify status systematically.',
    tags: ['Configuration', 'CLI Basics'],
    iconKey: 'sliders',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'lan-network-design',
    number: '01',
    title: 'LAN Network Design',
    shortSubtitle: 'Local Area Network Simulation',
    description:
      'Designed and simulated a Local Area Network using networking concepts and Cisco Packet Tracer.',
    thumbnail: 'lan',
    projectType: 'Student Learning Project',
    tags: ['Cisco Packet Tracer', 'LAN', 'IP Addressing', 'Networking'],
    objective:
      'Model a structured Local Area Network inside Cisco Packet Tracer to practice connecting end devices, switches, and a default gateway with a clean IPv4 addressing plan.',
    keyConcepts: [
      'Star topology layout with switch-based workstation distribution',
      'Private IPv4 subnetting and static host address assignment',
      'Default gateway configuration and ARP/ICMP verification',
      'Documentation of device roles and logical port connections',
    ],
    learningOutcomes: [
      'Strengthened practical understanding of how frames move across local switches',
      'Practiced diagnosing basic connectivity issues using ping and simulation mode',
      'Improved structured planning for small office / lab network layouts',
    ],
    disclaimer:
      'Illustrative SVG topology diagram created for portfolio presentation — not an actual Packet Tracer screenshot.',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'wan-network-simulation',
    number: '02',
    title: 'WAN Network Simulation',
    shortSubtitle: 'Multi-Site Architecture Study',
    description:
      'Explored Wide Area Network architecture and network communication through practical simulation.',
    thumbnail: 'wan',
    projectType: 'Student Lab Exercise',
    tags: ['WAN', 'Routing', 'Cisco Packet Tracer', 'Network Architecture'],
    objective:
      'Connect multiple separate local networks inside a simulated Wide Area Network to explore how routers forward packets between geographically distinct sites.',
    keyConcepts: [
      'Inter-LAN communication across dedicated router-to-router links',
      'Separate subnet assignment for each simulated branch location',
      'Introductory routing paths and gateway reachability validation',
      'Tracing packet hops end to end across intermediate nodes',
    ],
    learningOutcomes: [
      'Visualized the difference between Layer 2 switching and Layer 3 routing',
      'Observed how misconfigured gateways or routes block cross-site traffic',
      'Gained foundational comfort modeling multi-location network diagrams',
    ],
    disclaimer:
      'Illustrative SVG network diagram representing the conceptual multi-site lab architecture — not a live deployment or screenshot.',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'network-scanning-recon',
    number: '03',
    title: 'Network Scanning & Reconnaissance',
    shortSubtitle: 'Authorized Lab Discovery',
    description:
      'Practiced network discovery and service identification using Nmap in authorized lab environments.',
    thumbnail: 'nmap',
    projectType: 'Student Lab Exercise',
    tags: ['Nmap', 'Kali Linux', 'Network Discovery', 'Reconnaissance'],
    objective:
      'Understand how host discovery, port scanning, and basic service enumeration work by practicing Nmap strictly inside isolated, authorized learning labs.',
    keyConcepts: [
      'Distinguishing open, closed, and filtered port states',
      'Mapping common service ports to underlying protocols',
      'Service version inspection concepts for defensive inventory awareness',
      'Safe, authorized lab scoping and ethical reconnaissance boundaries',
    ],
    learningOutcomes: [
      'Learned to interpret structured Nmap scan output accurately',
      'Connected open services back to foundational TCP/IP and port knowledge',
      'Developed stronger awareness of why unused ports should be minimized',
    ],
    disclaimer:
      'Thumbnail displays fictional demonstration data using a private RFC 1918 lab address (10.0.2.15) for visual illustration only.',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'linux-cybersecurity-lab',
    number: '04',
    title: 'Linux & Cybersecurity Lab',
    shortSubtitle: 'Foundational Security Practice',
    description:
      'Explored Kali Linux commands and cybersecurity tools to understand security testing fundamentals.',
    thumbnail: 'kali',
    projectType: 'Student Learning Project',
    tags: ['Kali Linux', 'Linux', 'Metasploit', 'Security Fundamentals'],
    objective:
      'Build comfort inside a Linux-based cybersecurity study environment by practicing command-line fundamentals and exploring introductory security frameworks safely.',
    keyConcepts: [
      'Linux file system hierarchy, permissions, and shell workflows',
      'Networking diagnostic utilities and package management basics',
      'Introductory structure of the Metasploit Framework in learning labs',
      'Documentation of observations, commands, and foundational takeaways',
    ],
    learningOutcomes: [
      'Built day-to-day confidence operating inside the Linux command line',
      'Gained familiarity with the purpose and workflow of core security utilities',
      'Reinforced responsible, lab-only learning habits and curiosity',
    ],
    disclaimer:
      'Illustrative workstation mockup built with custom SVG graphics — not an actual terminal capture or live system screenshot.',
    githubUrl: null,
    liveDemoUrl: null,
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'edu-bca',
    kind: 'education',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Jaipur National University (JNU), Jaipur',
    location: 'Jaipur, Rajasthan, India',
    status: 'Currently Pursuing',
    summary:
      'Undergraduate degree building core foundations in computing, software concepts, operating systems, and computer networks.',
    focusAreas: [
      'Computer Applications',
      'Operating Systems',
      'Computer Networking',
      'Information Technology',
    ],
  },
  {
    id: 'edu-nicdai',
    kind: 'training',
    title: 'Cybersecurity Professional Course',
    institution: 'National Institute of Cyber Defense & AI (NICDAI)',
    status: 'Currently Pursuing',
    summary:
      'Dedicated professional training track focused on practical cybersecurity fundamentals, Linux tooling, networking labs, and ethical awareness.',
    focusAreas: [
      'Cybersecurity Fundamentals',
      'Kali Linux',
      'Network Security',
      'Nmap',
      'Hping3',
      'Metasploit',
      'CVE Awareness',
      'Metadata Analysis',
      'Cisco Packet Tracer',
      'LAN & WAN Networking',
    ],
  },
];

export const TERMINAL_COMMANDS = [
  'help',
  'whoami',
  'about',
  'skills',
  'projects',
  'education',
  'contact',
  'date',
  'clear',
] as const;

export const TERMINAL_INTRO = [
  { cmd: 'whoami', output: ['Sumit Kumar Jangir'] },
  { cmd: 'education', output: ['BCA | Jaipur National University'] },
  { cmd: 'training', output: ['Cybersecurity Professional Course | NICDAI'] },
  { cmd: 'interests', output: ['Cybersecurity | Networking | Ethical Hacking'] },
  { cmd: 'mission', output: ['Learn. Explore. Secure.'] },
];
