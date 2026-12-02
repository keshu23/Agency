import { agency } from "@/data/siteConfig";

export const LogoMark = ({ className = "w-9 h-9" }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      width="40"
      height="40"
      rx="11"
      fill="#0B0D13"
      stroke="rgba(255,255,255,0.14)"
    />
    <path
      d="M11 28L20 12L29 28"
      stroke="url(#logo-grad)"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.5 22H25.5"
      stroke="#3B82F6"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <circle cx="20" cy="12" r="2.5" fill="#8B5CF6" />
    <defs>
      <linearGradient
        id="logo-grad"
        x1="12"
        y1="12"
        x2="28"
        y2="28"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#3B82F6" />
        <stop offset="1" stopColor="#8B5CF6" />
      </linearGradient>
    </defs>
  </svg>
);

export const Brand = () => (
  <span className="flex items-center gap-2.5 select-none">
    <LogoMark className="w-9 h-9 shrink-0" />
    <span className="font-display font-bold text-[13px] tracking-[0.16em] text-white uppercase whitespace-nowrap">
      {agency.name}
    </span>
  </span>
);
