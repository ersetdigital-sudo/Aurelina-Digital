type IconProps = { className?: string };

export function CheckIcon({ className = "w-4 h-4 inline-block align-[-2px]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function BoltIcon({ className = "w-4 h-4 inline-block align-[-2px]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke="currentColor" strokeWidth={0} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
    </svg>
  );
}

export function FlameIcon({ className = "w-8 h-8 md:w-9 md:h-9 text-[#ff5a1f] align-[-4px] inline-block align-[-2px]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke="currentColor" strokeWidth={0} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z" />
    </svg>
  );
}

export function SparkIcon({ className = "w-3.5 h-3.5 inline-block align-[-2px]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke="currentColor" strokeWidth={0} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10z" />
    </svg>
  );
}

export function LockIcon({ className = "w-3.5 h-3.5 inline-block align-[-2px]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function GemIcon({ className = "w-3 h-3 inline-block align-[-1px] text-[#1b3fe0]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M6 3h12l4 6-10 12L2 9z" />
    </svg>
  );
}

export function GreenCheckIcon({ className = "w-4 h-4 text-[#0a8f5a] inline-block align-[-2px]" }: IconProps) {
  return <CheckIcon className={className} />;
}

export function PartyIcon({ className = "w-8 h-8 text-[#ff5a1f] inline-block align-[-2px]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3 21 5-14 9 9z" />
      <path d="M14 4v2M19 9h2M17 6l2-2" />
    </svg>
  );
}

function CardIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" style={{ width: "55%", height: "55%" }} fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function Bolt55Icon() {
  return (
    <CardIcon>
      <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
    </CardIcon>
  );
}

export function Tag55Icon() {
  return (
    <CardIcon>
      <path d="M20 12 12 20 4 12V4h8z" />
      <circle cx="8.5" cy="8.5" r="1.5" />
    </CardIcon>
  );
}

export function Shield55Icon() {
  return (
    <CardIcon>
      <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z" />
      <path d="m9 12 2 2 4-4" />
    </CardIcon>
  );
}

export function Chat55Icon() {
  return (
    <CardIcon>
      <path d="M4 15a8 8 0 1 1 3 3l-4 1z" />
    </CardIcon>
  );
}