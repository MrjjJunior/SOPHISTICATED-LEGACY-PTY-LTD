import { useState } from 'react';
import { Monitor, Smartphone, Cable } from 'lucide-react';
import { ProductCategory, SvgIllustrationKey } from '../types';

interface ProductVisualProps {
  imageUrl?: string;
  svgKey?: SvgIllustrationKey;
  name: string;
  category: ProductCategory;
  className?: string;
}

function TechnicalSvgIllustration({ svgKey }: { svgKey: SvgIllustrationKey }) {
  if (svgKey === 'ultrabook-14') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Ultrabook 14 technical hardware profile"
      >
        <defs>
          <linearGradient id="aluBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D7DCE2" />
            <stop offset="100%" stopColor="#B8C0CA" />
          </linearGradient>
          <linearGradient id="oledScreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B2230" />
            <stop offset="100%" stopColor="#0F4C81" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="#ECEEF1" />
        <ellipse cx="200" cy="238" rx="135" ry="12" fill="#D4D8DF" />
        <polygon points="82,78 308,68 318,186 92,196" fill="#232830" rx="6" />
        <polygon points="90,86 300,77 308,178 98,187" fill="url(#oledScreen)" />
        <line x1="115" y1="112" x2="235" y2="106" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="2" />
        <line x1="117" y1="126" x2="195" y2="122" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="2" />
        <polygon points="92,196 318,186 344,225 66,236" fill="url(#aluBody)" />
        <polygon points="66,236 344,225 344,232 66,243" fill="#9AA3B0" />
        <polygon points="108,199 298,191 310,210 96,219" fill="#3B424D" opacity="0.85" />
        <polygon points="175,219 235,216 240,226 170,229" fill="#A5AEBB" />
        <text x="28" y="274" fill="#5C6370" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          12.4 MM CHASSIS · 1.18 KG
        </text>
      </svg>
    );
  }

  if (svgKey === 'studio-phone-air') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Compact 5G smartphone architectural hardware drawing"
      >
        <defs>
          <linearGradient id="phoneBack" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DCE1E7" />
            <stop offset="100%" stopColor="#B8C1CC" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="#ECEEF1" />
        <ellipse cx="200" cy="252" rx="85" ry="10" fill="#D2D6DE" />
        <rect x="142" y="42" width="116" height="206" rx="22" fill="#2A303A" />
        <rect x="146" y="46" width="108" height="198" rx="19" fill="url(#phoneBack)" />
        <rect x="158" y="58" width="44" height="58" rx="12" fill="#C4CCD6" stroke="#9AA4B2" strokeWidth="1.5" />
        <circle cx="174" cy="74" r="9" fill="#181C22" />
        <circle cx="174" cy="74" r="4" fill="#0F4C81" />
        <circle cx="174" cy="99" r="9" fill="#181C22" />
        <circle cx="174" cy="99" r="4" fill="#34495E" />
        <circle cx="192" cy="86" r="4" fill="#E9ECEF" stroke="#9AA4B2" strokeWidth="1" />
        <rect x="184" y="232" width="32" height="4" rx="2" fill="#6D7684" />
        <text x="28" y="274" fill="#5C6370" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          6.1 IN LTPO · DUAL ESIM · IP68
        </text>
      </svg>
    );
  }

  if (svgKey === 'hdmi-8k-cable') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="HDMI 2.1 ultra high speed cable schematic"
      >
        <rect width="400" height="300" fill="#ECEEF1" />
        <path
          d="M 55 180 C 120 180, 120 95, 200 95 C 280 95, 280 205, 345 205"
          fill="none"
          stroke="#2C323B"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 55 180 C 120 180, 120 95, 200 95 C 280 95, 280 205, 345 205"
          fill="none"
          stroke="#5C6470"
          strokeWidth="6"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
        <rect x="64" y="164" width="54" height="32" rx="4" fill="#3B424D" />
        <rect x="42" y="170" width="22" height="20" rx="2" fill="#C9A24D" />
        <rect x="280" y="189" width="54" height="32" rx="4" fill="#3B424D" />
        <rect x="334" y="195" width="24" height="20" rx="2" fill="#C9A24D" />
        <text x="28" y="274" fill="#5C6370" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          48 GBPS · 8K 60HZ / 4K 120HZ
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full"
      role="img"
      aria-label="240W USB-C PD E-Marker braided cable schematic"
    >
      <rect width="400" height="300" fill="#ECEEF1" />
      <circle cx="200" cy="145" r="74" fill="none" stroke="#252B33" strokeWidth="13" />
      <circle cx="200" cy="145" r="64" fill="none" stroke="#4D5562" strokeWidth="8" />
      <rect x="256" y="124" width="66" height="28" rx="6" fill="#0F4C81" />
      <rect x="322" y="130" width="24" height="16" rx="4" fill="#C4CCD6" />
      <rect x="78" y="138" width="66" height="28" rx="6" fill="#252B33" />
      <rect x="54" y="144" width="24" height="16" rx="4" fill="#C4CCD6" />
      <text x="271" y="142" fill="#FFFFFF" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        240W PD
      </text>
      <text x="28" y="274" fill="#5C6370" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        E-MARKER IC · 48V / 5A EPR
      </text>
    </svg>
  );
}

export function ProductVisual({
  imageUrl,
  svgKey,
  name,
  category,
  className = '',
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const CategoryIcon =
    category === 'Computers' ? Monitor : category === 'Phones' ? Smartphone : Cable;

  if (svgKey && (!imageUrl || imgFailed)) {
    return (
      <div className={`relative w-full aspect-[4/3] bg-[#ECEEF1] overflow-hidden ${className}`}>
        <TechnicalSvgIllustration svgKey={svgKey} />
      </div>
    );
  }

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative w-full aspect-[4/3] bg-[#ECEEF1] overflow-hidden ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full aspect-[4/3] bg-[#ECEEF1] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <CategoryIcon className="w-10 h-10 text-[#5C6370] mb-2" strokeWidth={1.5} />
      <span className="text-xs font-medium text-[#5C6370]">{name}</span>
    </div>
  );
}
