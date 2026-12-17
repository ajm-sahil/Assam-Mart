/**
 * ProductArtVisual
 * Dedicated heritage vector studio compositions for Assam Mart items beyond the
 * photographic catalog, ensuring every product has a unique, crisp visual.
 */

const ART_PALETTES = {
  'tea-premium': { bg: '#F4E8D4', accent: '#8B1E2D', secondary: '#D6A84F', ink: '#2B221E' },
  'tea-herbal': { bg: '#EEF3E7', accent: '#2D5A36', secondary: '#C49A45', ink: '#222A21' },
  'tea-gift-box': { bg: '#F5E7DC', accent: '#8B1E2D', secondary: '#C79238', ink: '#2C211D' },
  'grain-komal': { bg: '#F7EFE0', accent: '#9B6B2F', secondary: '#D6A84F', ink: '#2B231B' },
  'grain-black': { bg: '#EFEAE8', accent: '#4A2B4F', secondary: '#C59B43', ink: '#231D24' },
  'grain-red': { bg: '#F8EAE4', accent: '#9E3828', secondary: '#D6A84F', ink: '#2B1F1C' },
  'grain-organic': { bg: '#F1F3EA', accent: '#46633B', secondary: '#C59B43', ink: '#222820' },
  'spice-mustard': { bg: '#FAF0D7', accent: '#A66F17', secondary: '#8B1E2D', ink: '#292217' },
  'grain-pulses': { bg: '#F4ECE2', accent: '#6B4E35', secondary: '#D6A84F', ink: '#28211B' },
  'spice-chili-powder': { bg: '#FAE8E4', accent: '#A82422', secondary: '#D6A84F', ink: '#2D1B1A' },
  'spice-chili-sauce': { bg: '#F8E6E4', accent: '#8B1E2D', secondary: '#D6A84F', ink: '#281B1A' },
  'spice-mango': { bg: '#FAF0DA', accent: '#A86416', secondary: '#3E6235', ink: '#2A2218' },
  'spice-garlic': { bg: '#F7F1E9', accent: '#7D5C43', secondary: '#8B1E2D', ink: '#2A231E' },
  'spice-ginger': { bg: '#F7EFE1', accent: '#9C7029', secondary: '#6D4F2D', ink: '#2A2218' },
  'spice-turmeric': { bg: '#FCF0D4', accent: '#B8740F', secondary: '#8B1E2D', ink: '#2C2115' },
  'spice-pepper': { bg: '#EEEBE7', accent: '#3D3530', secondary: '#B58732', ink: '#1E1B18' },
  'bamboo-wall-decor': { bg: '#F5EDE0', accent: '#8C5E2A', secondary: '#8B1E2D', ink: '#282119' },
  'bamboo-storage': { bg: '#F3E9D8', accent: '#93642E', secondary: '#5D4021', ink: '#282018' },
  'bamboo-tray': { bg: '#F6EEE1', accent: '#855A28', secondary: '#D6A84F', ink: '#272018' },
  'bamboo-utensils': { bg: '#F2EBE0', accent: '#7A542B', secondary: '#3E6235', ink: '#261F18' },
  'textile-cushions': { bg: '#F8ECE6', accent: '#8B1E2D', secondary: '#D6A84F', ink: '#271E1D' },
  'textile-bedsheet': { bg: '#F6F0E6', accent: '#8B1E2D', secondary: '#B58732', ink: '#25201D' },
  'textile-wall-hanging': { bg: '#F9ECE4', accent: '#8B1E2D', secondary: '#D6A84F', ink: '#281E1C' },
  'textile-curtains': { bg: '#F5EFE5', accent: '#7D202D', secondary: '#C99B3F', ink: '#25201C' },
  'textile-bag': { bg: '#F7EDE2', accent: '#8B1E2D', secondary: '#C89232', ink: '#271F1A' },
};

function renderArtworkShapes(artType, p) {
  switch (artType) {
    case 'tea-premium':
      return (
        <g>
          <rect x="115" y="72" width="76" height="106" rx="8" fill={p.ink} />
          <rect x="111" y="64" width="84" height="16" rx="4" fill={p.secondary} />
          <rect x="128" y="96" width="50" height="54" rx="4" fill={p.secondary} opacity="0.22" stroke={p.secondary} strokeWidth="1.5" />
          <circle cx="153" cy="118" r="12" fill={p.secondary} />
          <rect x="206" y="88" width="68" height="90" rx="8" fill={p.accent} />
          <rect x="202" y="80" width="76" height="15" rx="4" fill={p.secondary} />
          <path d="M240 112 C250 122 250 138 240 148 C230 138 230 122 240 112Z" fill={p.secondary} />
          <path d="M74 176 Q190 190 308 176" stroke={p.secondary} strokeWidth="2" fill="none" />
        </g>
      );
    case 'tea-herbal':
      return (
        <g>
          <path d="M126 176 Q134 114 102 68" stroke={p.accent} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M142 176 Q152 106 168 58" stroke={p.accent} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M158 176 Q178 122 204 82" stroke={p.accent} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M220 144 C205 112 246 84 268 106 C252 134 236 144 220 144Z" fill={p.accent} opacity="0.85" />
          <path d="M214 146 C192 128 172 146 184 166 C204 166 212 158 214 146Z" fill={p.accent} opacity="0.65" />
          <ellipse cx="222" cy="176" rx="56" ry="11" fill={p.secondary} opacity="0.35" />
          <path d="M182 156 Q222 192 262 156Z" fill={p.ink} />
        </g>
      );
    case 'tea-gift-box':
      return (
        <g>
          <rect x="92" y="88" width="196" height="92" rx="10" fill={p.accent} />
          <rect x="92" y="74" width="196" height="24" rx="6" fill={p.ink} />
          <rect x="176" y="74" width="28" height="106" fill={p.secondary} />
          <circle cx="136" cy="134" r="18" fill="none" stroke={p.secondary} strokeWidth="2" />
          <circle cx="244" cy="134" r="18" fill="none" stroke={p.secondary} strokeWidth="2" />
          <path d="M190 74 C172 52 156 58 166 74 M190 74 C208 52 224 58 214 74" stroke={p.secondary} strokeWidth="3" fill="none" />
        </g>
      );
    case 'grain-komal':
    case 'grain-black':
    case 'grain-red':
    case 'grain-organic':
    case 'grain-pulses': {
      const bowlColor =
        artType === 'grain-black'
          ? '#36233B'
          : artType === 'grain-red'
            ? '#923022'
            : artType === 'grain-organic'
              ? '#4F6D40'
              : artType === 'grain-pulses'
                ? '#6D4C2F'
                : '#D9B97E';
      return (
        <g>
          <path d="M112 132 Q190 198 268 132Z" fill={p.ink} />
          <ellipse cx="190" cy="132" rx="78" ry="20" fill={bowlColor} />
          <path d="M116 132 Q190 92 264 132" fill={bowlColor} />
          <ellipse cx="164" cy="118" rx="6" ry="3" transform="rotate(-18 164 118)" fill="#FFF8EE" opacity="0.7" />
          <ellipse cx="192" cy="112" rx="6" ry="3" transform="rotate(12 192 112)" fill="#FFF8EE" opacity="0.7" />
          <ellipse cx="218" cy="120" rx="6" ry="3" transform="rotate(-8 218 120)" fill="#FFF8EE" opacity="0.7" />
          <path d="M96 176 Q96 108 118 68" stroke={p.secondary} strokeWidth="2" fill="none" />
          <ellipse cx="108" cy="84" rx="5" ry="9" transform="rotate(-24 108 84)" fill={p.secondary} />
          <ellipse cx="102" cy="104" rx="5" ry="9" transform="rotate(-18 102 104)" fill={p.secondary} />
          <ellipse cx="282" cy="96" rx="5" ry="9" transform="rotate(20 282 96)" fill={p.secondary} />
          <path d="M286 176 Q286 120 272 78" stroke={p.secondary} strokeWidth="2" fill="none" />
        </g>
      );
    }
    case 'spice-mustard':
    case 'spice-ginger':
    case 'spice-turmeric':
    case 'spice-pepper':
      return (
        <g>
          <path d="M128 142 Q190 198 252 142Z" fill={p.ink} />
          <path d="M134 142 Q190 88 246 142Z" fill={p.accent} />
          <circle cx="176" cy="128" r="3" fill={p.secondary} />
          <circle cx="196" cy="122" r="3.5" fill={p.secondary} />
          <circle cx="210" cy="132" r="3" fill={p.secondary} />
          <circle cx="164" cy="136" r="2.5" fill={p.secondary} />
          <rect x="242" y="138" width="44" height="10" rx="5" transform="rotate(-25 242 138)" fill={p.secondary} />
          <path d="M100 176 L280 176" stroke={p.secondary} strokeWidth="2" opacity="0.65" />
        </g>
      );
    case 'spice-chili-powder':
    case 'spice-chili-sauce':
      return (
        <g>
          <rect x="158" y="88" width="64" height="96" rx="12" fill="#FFFFFF" stroke={p.ink} strokeWidth="2.5" />
          <rect x="172" y="56" width="36" height="34" rx="4" fill="#FFFFFF" stroke={p.ink} strokeWidth="2.5" />
          <rect x="170" y="50" width="40" height="12" rx="3" fill={p.accent} />
          <rect x="164" y="106" width="52" height="72" rx="6" fill={p.accent} />
          <rect x="170" y="122" width="40" height="32" rx="3" fill="#FFF8EE" />
          <path d="M190 127 C196 133 196 142 190 148 C184 142 184 133 190 127Z" fill={p.accent} />
        </g>
      );
    case 'spice-mango':
    case 'spice-garlic':
      return (
        <g>
          <rect x="148" y="80" width="84" height="104" rx="14" fill="#FFFFFF" stroke={p.ink} strokeWidth="2.5" />
          <rect x="158" y="64" width="64" height="18" rx="4" fill={p.secondary} />
          <rect x="156" y="102" width="68" height="72" rx="8" fill={p.accent} opacity="0.9" />
          <rect x="164" y="118" width="52" height="36" rx="4" fill="#FFF8EE" />
          <circle cx="190" cy="136" r="10" fill={p.accent} />
          <circle cx="122" cy="168" r="10" fill={p.accent} opacity="0.75" />
          <circle cx="258" cy="166" r="12" fill={p.secondary} opacity="0.85" />
        </g>
      );
    case 'bamboo-wall-decor':
      return (
        <g>
          <circle cx="190" cy="126" r="62" fill="none" stroke={p.accent} strokeWidth="4" />
          <circle cx="190" cy="126" r="46" fill={p.secondary} opacity="0.25" stroke={p.accent} strokeWidth="2" />
          <path d="M190 64 L190 188 M128 126 L252 126 M146 82 L234 170 M234 82 L146 170" stroke={p.accent} strokeWidth="1.5" opacity="0.75" />
          <polygon points="190,94 222,126 190,158 158,126" fill="none" stroke={p.secondary} strokeWidth="3" />
          <circle cx="190" cy="126" r="10" fill={p.accent} />
        </g>
      );
    case 'bamboo-storage':
    case 'bamboo-tray':
      return (
        <g>
          <rect x="104" y="94" width="172" height="80" rx="8" fill={p.accent} opacity="0.88" />
          <rect x="98" y="80" width="184" height="20" rx="5" fill={p.ink} />
          <path d="M114 114 L266 114 M114 134 L266 134 M114 154 L266 154" stroke="#FFF8EE" strokeWidth="1.5" opacity="0.45" />
          <rect x="172" y="85" width="36" height="10" rx="3" fill={p.secondary} />
        </g>
      );
    case 'bamboo-utensils':
      return (
        <g>
          <ellipse cx="148" cy="96" rx="22" ry="30" fill={p.accent} />
          <rect x="142" y="122" width="12" height="62" rx="5" fill={p.accent} />
          <rect x="184" y="70" width="12" height="114" rx="5" fill={p.secondary} />
          <rect x="174" y="64" width="32" height="44" rx="4" fill={p.secondary} />
          <path d="M228 72 L228 184 M240 72 L240 184" stroke={p.ink} strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case 'textile-cushions':
      return (
        <g>
          <rect x="106" y="76" width="96" height="96" rx="10" fill="#FFFFFF" stroke={p.ink} strokeWidth="2" />
          <rect x="116" y="114" width="76" height="20" fill={p.accent} />
          <rect x="178" y="88" width="96" height="96" rx="10" fill="#FFF8EE" stroke={p.accent} strokeWidth="2" />
          <polygon points="226,112 248,136 226,160 204,136" fill="none" stroke={p.secondary} strokeWidth="2.5" />
          <circle cx="226" cy="136" r="6" fill={p.accent} />
        </g>
      );
    case 'textile-curtains':
      return (
        <g>
          <line x1="92" y1="62" x2="288" y2="62" stroke={p.ink} strokeWidth="4" strokeLinecap="round" />
          <rect x="106" y="66" width="72" height="118" rx="3" fill="#FFFFFF" stroke={p.ink} strokeWidth="1.5" />
          <rect x="202" y="66" width="72" height="118" rx="3" fill="#FFFFFF" stroke={p.ink} strokeWidth="1.5" />
          <rect x="106" y="148" width="72" height="18" fill={p.accent} />
          <rect x="202" y="148" width="72" height="18" fill={p.accent} />
        </g>
      );
    case 'textile-bag':
      return (
        <g>
          <path d="M158 88 C158 58 222 58 222 88" fill="none" stroke={p.ink} strokeWidth="5" strokeLinecap="round" />
          <path d="M126 88 L254 88 L244 182 L136 182Z" fill="#FFFFFF" stroke={p.ink} strokeWidth="2" />
          <rect x="132" y="116" width="116" height="24" fill={p.accent} />
          <polygon points="190,118 202,128 190,138 178,128" fill={p.secondary} />
        </g>
      );
    case 'textile-bedsheet':
    case 'textile-wall-hanging':
    default:
      return (
        <g>
          <rect x="108" y="66" width="164" height="118" rx="6" fill="#FFFFFF" stroke={p.ink} strokeWidth="2" />
          <rect x="108" y="82" width="164" height="22" fill={p.accent} />
          <rect x="108" y="148" width="164" height="22" fill={p.accent} />
          <polygon points="145,126 165,108 185,126 165,144" fill="none" stroke={p.secondary} strokeWidth="2.5" />
          <polygon points="195,126 215,108 235,126 215,144" fill="none" stroke={p.secondary} strokeWidth="2.5" />
          <circle cx="165" cy="126" r="4" fill={p.accent} />
          <circle cx="215" cy="126" r="4" fill={p.accent} />
        </g>
      );
  }
}

export default function ProductArtVisual({ product, compact = false }) {
  const palette = ART_PALETTES[product.artType] || ART_PALETTES['tea-premium'];

  return (
    <div className={`product-art-visual ${compact ? 'is-compact' : ''}`}>
      <svg
        viewBox="0 0 380 250"
        preserveAspectRatio="xMidYMid slice"
        className="product-art-svg"
        role="img"
        aria-label={product.name}
      >
        <rect x="0" y="0" width="380" height="250" fill={palette.bg} />
        <rect
          x="14"
          y="14"
          width="352"
          height="222"
          rx="8"
          fill="none"
          stroke={palette.secondary}
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        {renderArtworkShapes(product.artType, palette)}
        {!compact && (
          <text
            x="190"
            y="218"
            textAnchor="middle"
            fill={palette.ink}
            fontSize="11"
            fontWeight="600"
            letterSpacing="2"
            opacity="0.72"
          >
            {(product.origin || 'ASSAM HERITAGE').toUpperCase()}
          </text>
        )}
      </svg>
    </div>
  );
}
