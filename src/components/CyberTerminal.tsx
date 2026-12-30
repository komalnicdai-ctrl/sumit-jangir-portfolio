import React, { useEffect, useRef, useState } from 'react';
import { CornerDownLeft, RotateCcw, Shield, Terminal as TerminalIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  FEATURED_PROJECTS,
  SITE_CONFIG,
  TERMINAL_COMMANDS,
  TERMINAL_INTRO,
} from '../data/portfolio';

interface TerminalLine {
  id: number;
  kind: 'command' | 'output' | 'accent' | 'error' | 'muted';
  text: string;
}

const buildCommandOutput = (raw: string): Omit<TerminalLine, 'id'>[] => {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case 'help':
      return [
        { kind: 'accent', text: 'Available commands (safe frontend simulation):' },
        { kind: 'output', text: '  help       — List available commands' },
        { kind: 'output', text: '  whoami     — Display identity summary' },
        { kind: 'output', text: '  about      — Read short personal bio' },
        { kind: 'output', text: '  skills     — List cybersecurity & networking topics' },
        { kind: 'output', text: '  projects   — Show featured student lab projects' },
        { kind: 'output', text: '  education  — Display academic & training details' },
        { kind: 'output', text: '  contact    — Show location & contact availability' },
        { kind: 'output', text: '  date       — Show current local date & time' },
        { kind: 'output', text: '  clear      — Reset terminal output' },
      ];

    case 'whoami':
      return [
        { kind: 'output', text: SITE_CONFIG.fullName },
        { kind: 'muted', text: `${SITE_CONFIG.profession} | ${SITE_CONFIG.secondaryTitle}` },
        { kind: 'muted', text: `Location: ${SITE_CONFIG.location}` },
      ];

    case 'about':
      return [
        { kind: 'accent', text: `About ${SITE_CONFIG.fullName}:` },
        {
          kind: 'output',
          text: 'BCA student at Jaipur National University (JNU), Jaipur, from Kotputli, Rajasthan.',
        },
        {
          kind: 'output',
          text: 'Currently pursuing a Cybersecurity Professional Course from NICDAI to build',
        },
        {
          kind: 'output',
          text: 'practical knowledge in ethical hacking, networking, and digital security.',
        },
      ];

    case 'skills':
      return [
        { kind: 'accent', text: 'Core Learning Areas:' },
        { kind: 'output', text: '  [01] Network Security   : Nmap, Hping3, TCP/IP, DNS, Ports & Protocols' },
        { kind: 'output', text: '  [02] Security Tools     : Kali Linux, Metasploit Framework, Linux CLI' },
        { kind: 'output', text: '  [03] Cyber Knowledge    : CVE Awareness, Metadata Analysis, Dark Web Awareness' },
        { kind: 'output', text: '  [04] Networking & Sim   : Cisco Packet Tracer, LAN & WAN Architecture' },
        { kind: 'muted', text: '  Note: All skills are presented with honest learning-status labels.' },
      ];

    case 'projects':
      return [
        { kind: 'accent', text: 'Featured Student Learning Projects & Lab Exercises:' },
        ...FEATURED_PROJECTS.map((p) => ({
          kind: 'output' as const,
          text: `  [${p.number}] ${p.title} — ${p.shortSubtitle}`,
        })),
        { kind: 'muted', text: '  Scroll to Featured Projects above to inspect details.' },
      ];

    case 'education':
      return [
        { kind: 'accent', text: 'Education & Professional Training:' },
        { kind: 'output', text: `  • ${SITE_CONFIG.degree}` },
        { kind: 'muted', text: `    ${SITE_CONFIG.university} (Currently Pursuing)` },
        { kind: 'output', text: `  • ${SITE_CONFIG.trainingProgram}` },
        { kind: 'muted', text: `    ${SITE_CONFIG.trainingInstitute} (Currently Pursuing)` },
      ];

    case 'contact':
      return [
        { kind: 'accent', text: 'Contact Information:' },
        { kind: 'output', text: `  Location : ${SITE_CONFIG.location}` },
        { kind: 'muted', text: '  Email    : Not yet provided' },
        { kind: 'muted', text: '  LinkedIn : Not yet provided' },
        { kind: 'muted', text: '  GitHub   : Not yet provided' },
      ];

    case 'date':
      return [{ kind: 'output', text: new Date().toString() }];

    default:
      return [
        {
          kind: 'error',
          text: `command not found: ${raw.trim()} — type "help" for available commands.`,
        },
      ];
  }
};

const prefersReducedMotionInitial = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const buildIntroLines = (startId = 1): TerminalLine[] => {
  let id = startId;
  const initial: TerminalLine[] = [];
  TERMINAL_INTRO.forEach((entry) => {
    initial.push({ id: id++, kind: 'command', text: entry.cmd });
    entry.output.forEach((o) => initial.push({ id: id++, kind: 'output', text: o }));
  });
  return initial;
};

export const CyberTerminal: React.FC = () => {
  const [lines, setLines] = useState<TerminalLine[]>(() =>
    prefersReducedMotionInitial() ? buildIntroLines(1) : []
  );
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [introDone, setIntroDone] = useState<boolean>(() =>
    prefersReducedMotionInitial()
  );

  const nextIdRef = useRef(100);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const makeLine = (kind: TerminalLine['kind'], text: string): TerminalLine => ({
    id: nextIdRef.current++,
    kind,
    text,
  });

  // Play animated welcome sequence once on mount when motion is allowed
  useEffect(() => {
    if (prefersReducedMotionInitial()) return;

    const queue: Omit<TerminalLine, 'id'>[] = [];
    TERMINAL_INTRO.forEach((entry) => {
      queue.push({ kind: 'command', text: entry.cmd });
      entry.output.forEach((o) => queue.push({ kind: 'output', text: o }));
    });

    let i = 0;
    const timer = window.setInterval(() => {
      if (i >= queue.length) {
        window.clearInterval(timer);
        setIntroDone(true);
        return;
      }
      const next = queue[i++];
      setLines((prev) => [...prev, makeLine(next.kind, next.text)]);
    }, 240);

    return () => window.clearInterval(timer);
  }, []);

  // Auto-scroll terminal output to bottom
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [lines]);

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);
    setInput('');

    if (normalized === 'clear') {
      setLines([
        makeLine('muted', 'Terminal cleared. Type "help" to see available commands.'),
      ]);
      return;
    }

    const response = buildCommandOutput(trimmed);
    setLines((prev) => [
      ...prev,
      makeLine('command', trimmed),
      ...response.map((r) => makeLine(r.kind, r.text)),
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  const handleReset = () => {
    const initial: TerminalLine[] = [];
    TERMINAL_INTRO.forEach((entry) => {
      initial.push(makeLine('command', entry.cmd));
      entry.output.forEach((o) => initial.push(makeLine('output', o)));
    });
    setLines(initial);
    setIntroDone(true);
    setInput('');
    inputRef.current?.focus();
  };

  return (
    <section
      id="terminal"
      aria-labelledby="terminal-heading"
      className="surface-primary py-20 sm:py-28 border-b border-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Context & Quick Command Suggestions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#E50914] mb-3 block">
              My Digital Workspace
            </span>
            <h2
              id="terminal-heading"
              className="font-heading font-extrabold text-ink leading-[1.12] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(1.95rem, 3.2vw, 2.7rem)' }}
            >
              Inside My Cybersecurity Lab
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-body">
              Explore my portfolio through an interactive command-line experience. Type a command or tap any suggestion below.
            </p>

            {/* Quick Command Chips (great for mobile & discoverability) */}
            <div className="mt-7">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-caption mb-3">
                Quick Commands
              </p>
              <div className="flex flex-wrap gap-2">
                {TERMINAL_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => executeCommand(cmd)}
                    className="px-3.5 py-2 rounded-xl font-mono text-[12.5px] font-medium bg-[var(--bg-secondary)] border border-line text-ink hover:border-[#E50914] hover:text-[#E50914] transition-colors cursor-pointer"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            {/* Safe simulation note */}
            <div className="mt-6 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-caption rounded-xl p-3.5 bg-[var(--bg-secondary)] border border-line">
              <Shield className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
              <span>
                Safe frontend simulation only — does not run OS commands, perform network scans, or connect to external systems. Use <code className="font-mono text-ink">↑</code>/<code className="font-mono text-ink">↓</code> arrows for command history.
              </span>
            </div>
          </motion.div>

          {/* Right Interactive Terminal Window */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div
              onClick={() => inputRef.current?.focus()}
              className="rounded-2xl overflow-hidden bg-[#090F17] border border-slate-700/70 shadow-[0_28px_60px_-20px_rgba(9,15,23,0.55)] cursor-text"
            >
              {/* Terminal Header Bar */}
              <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-[#0F1724] border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                  <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>

                <div className="flex items-center gap-2 font-mono text-[12px] text-slate-300">
                  <TerminalIcon className="w-3.5 h-3.5 text-[#E50914]" />
                  <span>sumit@cyberlab: ~</span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleReset();
                  }}
                  aria-label="Replay terminal intro"
                  title="Replay intro"
                  className="text-slate-400 hover:text-white transition-colors p-1 rounded cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Scrollable Terminal Body */}
              <div
                ref={scrollContainerRef}
                role="log"
                aria-live="polite"
                aria-label="Interactive cybersecurity terminal output"
                className="terminal-scroll h-[340px] sm:h-[380px] overflow-y-auto px-4 sm:px-6 py-5 font-mono text-[13px] sm:text-[13.5px] leading-[1.7] space-y-1.5"
              >
                {lines.map((line) => {
                  if (line.kind === 'command') {
                    return (
                      <div key={line.id} className="flex flex-wrap items-baseline gap-x-2 pt-1.5 first:pt-0">
                        <span className="text-[#E50914] font-semibold">sumit@cyberlab</span>
                        <span className="text-slate-500">:</span>
                        <span className="text-[#22D3EE]">~</span>
                        <span className="text-slate-400">$</span>
                        <span className="text-white font-medium break-all">{line.text}</span>
                      </div>
                    );
                  }

                  if (line.kind === 'accent') {
                    return (
                      <p key={line.id} className="text-[#22D3EE] font-medium whitespace-pre-wrap">
                        {line.text}
                      </p>
                    );
                  }

                  if (line.kind === 'error') {
                    return (
                      <p key={line.id} className="text-[#FF6B73] whitespace-pre-wrap">
                        {line.text}
                      </p>
                    );
                  }

                  if (line.kind === 'muted') {
                    return (
                      <p key={line.id} className="text-slate-400 whitespace-pre-wrap">
                        {line.text}
                      </p>
                    );
                  }

                  return (
                    <p key={line.id} className="text-[#00E5A0] whitespace-pre-wrap">
                      {line.text}
                    </p>
                  );
                })}

                {!introDone && (
                  <div className="flex items-center gap-2 pt-1.5">
                    <span className="text-[#E50914] font-semibold">sumit@cyberlab</span>
                    <span className="text-slate-400">:~$</span>
                    <span className="inline-block w-2.5 h-4 bg-[#00E5A0] animate-cursor" />
                  </div>
                )}
              </div>

              {/* Terminal Input Line */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 px-4 sm:px-6 py-3.5 bg-[#0C131F] border-t border-slate-800/90"
              >
                <label
                  htmlFor="cyber-terminal-input"
                  className="font-mono text-[12.5px] sm:text-[13px] shrink-0 select-none flex items-center"
                >
                  <span className="text-[#E50914] font-semibold">sumit@cyberlab</span>
                  <span className="text-slate-500 hidden sm:inline">:~</span>
                  <span className="text-slate-400 ml-1">$</span>
                </label>

                <input
                  ref={inputRef}
                  id="cyber-terminal-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type 'help'..."
                  autoComplete="off"
                  spellCheck={false}
                  className="flex-1 min-w-0 bg-transparent font-mono text-[13px] sm:text-[13.5px] text-white placeholder:text-slate-500 focus:outline-none caret-[#00E5A0]"
                />

                <button
                  type="submit"
                  aria-label="Run terminal command"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#E50914]/15 hover:bg-[#E50914] text-[#FF6B73] hover:text-white font-mono text-[11px] font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <span className="hidden sm:inline">Run</span>
                  <CornerDownLeft className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
