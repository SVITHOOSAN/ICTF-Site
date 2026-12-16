import { useState } from 'react';
import { SRI_LANKA_PROVINCES } from '../data/curriculum';

interface SriLankaMapProps {
  selectedProvinceId: string;
  onSelectProvince: (provinceId: string) => void;
}

interface ProvinceShape {
  id: string;
  shortName: string;
  capital: string;
  path: string;
  hubX: number;
  hubY: number;
  labelX: number;
  labelY: number;
  labelAnchor: 'start' | 'end' | 'middle';
}

const ISLAND_SILHOUETTE_PATH =
  'M 144 26 L 160 32 L 166 44 L 176 54 L 196 78 L 208 98 L 218 112 L 236 138 L 228 145 L 239 152 L 254 186 L 268 226 L 279 268 L 275 308 L 266 323 L 257 340 L 222 363 L 195 377 L 172 388 L 154 382 L 136 366 L 126 334 L 118 308 L 112 282 L 109 256 L 108 244 L 105 222 L 102 194 L 94 196 L 95 168 L 108 144 L 114 118 L 118 104 L 101 94 L 118 89 L 131 72 L 138 54 L 126 48 L 120 42 L 128 32 Z';

const PROVINCE_SHAPES: ProvinceShape[] = [
  {
    id: 'northern',
    shortName: 'Northern',
    capital: 'Jaffna',
    path: 'M 144 26 L 160 32 L 166 44 L 176 54 L 196 78 L 208 98 L 184 104 L 164 114 L 146 118 L 128 116 L 114 118 L 118 104 L 101 94 L 118 89 L 131 72 L 138 54 L 126 48 L 120 42 L 128 32 Z',
    hubX: 146,
    hubY: 42,
    labelX: 108,
    labelY: 36,
    labelAnchor: 'end',
  },
  {
    id: 'north-central',
    shortName: 'N. Central',
    capital: 'Anuradhapura',
    path: 'M 114 118 L 128 116 L 146 118 L 164 114 L 184 104 L 208 98 L 212 118 L 214 142 L 220 168 L 224 192 L 204 202 L 184 202 L 164 196 L 152 182 L 138 164 L 124 144 Z',
    hubX: 168,
    hubY: 148,
    labelX: 168,
    labelY: 136,
    labelAnchor: 'middle',
  },
  {
    id: 'north-western',
    shortName: 'N. Western',
    capital: 'Kurunegala',
    path: 'M 114 118 L 124 144 L 138 164 L 152 182 L 164 196 L 164 214 L 160 230 L 152 242 L 142 248 L 126 246 L 108 244 L 105 222 L 102 194 L 94 196 L 95 168 L 108 144 Z',
    hubX: 134,
    hubY: 204,
    labelX: 84,
    labelY: 196,
    labelAnchor: 'end',
  },
  {
    id: 'eastern',
    shortName: 'Eastern',
    capital: 'Trincomalee',
    path: 'M 208 98 L 218 112 L 236 138 L 228 145 L 239 152 L 254 186 L 268 226 L 279 268 L 275 308 L 266 323 L 246 306 L 236 268 L 232 238 L 222 216 L 224 192 L 220 168 L 214 142 L 212 118 Z',
    hubX: 256,
    hubY: 222,
    labelX: 288,
    labelY: 214,
    labelAnchor: 'start',
  },
  {
    id: 'central',
    shortName: 'Central',
    capital: 'Kandy',
    path: 'M 164 196 L 184 202 L 204 202 L 224 192 L 222 216 L 212 242 L 202 266 L 190 286 L 182 288 L 168 274 L 158 256 L 160 230 L 164 214 Z',
    hubX: 186,
    hubY: 242,
    labelX: 186,
    labelY: 229,
    labelAnchor: 'middle',
  },
  {
    id: 'uva',
    shortName: 'Uva',
    capital: 'Badulla',
    path: 'M 222 216 L 232 238 L 236 268 L 246 306 L 266 323 L 246 330 L 224 328 L 202 324 L 194 306 L 190 286 L 202 266 L 212 242 Z',
    hubX: 220,
    hubY: 284,
    labelX: 288,
    labelY: 286,
    labelAnchor: 'start',
  },
  {
    id: 'western',
    shortName: 'Western',
    capital: 'Colombo',
    path: 'M 108 244 L 126 246 L 142 248 L 142 276 L 146 302 L 142 324 L 126 334 L 118 308 L 112 282 L 109 256 Z',
    hubX: 118,
    hubY: 284,
    labelX: 88,
    labelY: 286,
    labelAnchor: 'end',
  },
  {
    id: 'sabaragamuwa',
    shortName: 'Sabaragamuwa',
    capital: 'Ratnapura',
    path: 'M 142 248 L 152 242 L 160 230 L 158 256 L 168 274 L 182 288 L 190 286 L 194 306 L 202 324 L 180 334 L 158 332 L 142 324 L 146 302 L 142 276 Z',
    hubX: 168,
    hubY: 302,
    labelX: 88,
    labelY: 326,
    labelAnchor: 'end',
  },
  {
    id: 'southern',
    shortName: 'Southern',
    capital: 'Galle',
    path: 'M 126 334 L 142 324 L 158 332 L 180 334 L 202 324 L 224 328 L 246 330 L 266 323 L 257 340 L 222 363 L 195 377 L 172 388 L 154 382 L 136 366 Z',
    hubX: 174,
    hubY: 364,
    labelX: 174,
    labelY: 412,
    labelAnchor: 'middle',
  },
];

export default function SriLankaMap({ selectedProvinceId, onSelectProvince }: SriLankaMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeShape =
    PROVINCE_SHAPES.find((p) => p.id === selectedProvinceId) ?? PROVINCE_SHAPES[6];
  const inspectedId = hoveredId ?? selectedProvinceId;
  const inspectedProvince =
    SRI_LANKA_PROVINCES.find((p) => p.id === inspectedId) ?? SRI_LANKA_PROVINCES[0];

  return (
    <div className="w-full max-w-[480px] rounded-xl border border-white/15 bg-[#10204A] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
        <div>
          <p className="text-xs font-semibold text-white">Sri Lanka Zoom Classroom Map</p>
          <p className="text-xs text-slate-300 mt-0.5">
            {inspectedProvince.name} · Hub: {inspectedProvince.capital}
          </p>
        </div>
        <span className="font-mono text-xs font-medium text-[#F59E0B] tabular-nums shrink-0">
          25 Districts
        </span>
      </div>

      <div className="mt-3 relative">
        <svg
          viewBox="0 0 380 436"
          className="w-full h-auto"
          role="img"
          aria-label="Interactive cartographic map of Sri Lanka showing all 9 provinces connected via ICTF Zoom classes"
        >
          <defs>
            <radialGradient id="oceanGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0B1633" stopOpacity="0" />
            </radialGradient>
            <filter id="islandShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#050B1C" floodOpacity="0.55" />
            </filter>
          </defs>

          {/* Subtle Ocean Aura */}
          <rect x="0" y="0" width="380" height="436" fill="url(#oceanGlow)" rx="12" />

          {/* Cartographic Latitude / Longitude Graticule */}
          <g stroke="#334E8E" strokeOpacity="0.32" strokeWidth="0.75" strokeDasharray="2 4">
            <line x1="20" y1="88" x2="360" y2="88" />
            <line x1="20" y1="188" x2="360" y2="188" />
            <line x1="20" y1="288" x2="360" y2="288" />
            <line x1="20" y1="388" x2="360" y2="388" />
            <line x1="112" y1="14" x2="112" y2="422" />
            <line x1="202" y1="14" x2="202" y2="422" />
            <line x1="292" y1="14" x2="292" y2="422" />
          </g>

          {/* Coordinate Labels */}
          <g fill="#64748B" fontSize="8.5" className="font-mono select-none">
            <text x="14" y="85">9°N</text>
            <text x="14" y="185">8°N</text>
            <text x="14" y="285">7°N</text>
            <text x="14" y="385">6°N</text>
            <text x="115" y="428">80°E</text>
            <text x="205" y="428">81°E</text>
            <text x="295" y="428">82°E</text>
          </g>

          {/* Outer Coastal Shelf Halo */}
          <path
            d={ISLAND_SILHOUETTE_PATH}
            fill="none"
            stroke="#60A5FA"
            strokeOpacity="0.22"
            strokeWidth="8"
            strokeLinejoin="round"
          />

          {/* Island Base Shadow */}
          <path
            d={ISLAND_SILHOUETTE_PATH}
            fill="#0D1B3E"
            filter="url(#islandShadow)"
          />

          {/* 9 Interactive Province Regions */}
          {PROVINCE_SHAPES.map((province) => {
            const isSelected = province.id === selectedProvinceId;
            const isHovered = province.id === hoveredId;

            let fill = '#19326E';
            let stroke = '#3E63B3';
            let strokeWidth = 1.1;

            if (isSelected) {
              fill = '#F59E0B';
              stroke = '#FEF3C7';
              strokeWidth = 1.6;
            } else if (isHovered) {
              fill = '#26499A';
              stroke = '#93C5FD';
              strokeWidth = 1.4;
            }

            return (
              <path
                key={province.id}
                d={province.path}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
                onClick={() => onSelectProvince(province.id)}
                onMouseEnter={() => setHoveredId(province.id)}
                onMouseLeave={() => setHoveredId(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProvince(province.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Select ${province.shortName} Province (${province.capital})`}
                aria-pressed={isSelected}
                className="cursor-pointer transition-colors duration-150 focus:outline-none"
              />
            );
          })}

          {/* Crisp Outer Coastline Trim */}
          <path
            d={ISLAND_SILHOUETTE_PATH}
            fill="none"
            stroke="#93C5FD"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeLinejoin="round"
            pointerEvents="none"
          />

          {/* Curved Zoom Broadcast Arcs from Selected Province */}
          <g pointerEvents="none">
            {PROVINCE_SHAPES.map((node) => {
              if (node.id === activeShape.id) return null;
              const midX = (activeShape.hubX + node.hubX) / 2;
              const midY = (activeShape.hubY + node.hubY) / 2 - 18;
              return (
                <path
                  key={`arc-${node.id}`}
                  d={`M ${activeShape.hubX} ${activeShape.hubY} Q ${midX} ${midY} ${node.hubX} ${node.hubY}`}
                  fill="none"
                  stroke="#FBBF24"
                  strokeOpacity="0.48"
                  strokeWidth="1.15"
                  strokeDasharray="3 3"
                />
              );
            })}
          </g>

          {/* Leader Lines for External Labels + Hub Markers */}
          {PROVINCE_SHAPES.map((node) => {
            const isSelected = node.id === selectedProvinceId;
            const isHovered = node.id === hoveredId;
            const needsLeader =
              node.id === 'northern' ||
              node.id === 'north-western' ||
              node.id === 'western' ||
              node.id === 'sabaragamuwa' ||
              node.id === 'eastern' ||
              node.id === 'uva' ||
              node.id === 'southern';

            return (
              <g key={`pin-${node.id}`} pointerEvents="none">
                {needsLeader && (
                  <line
                    x1={node.hubX}
                    y1={node.hubY}
                    x2={
                      node.labelAnchor === 'end'
                        ? node.labelX + 4
                        : node.labelAnchor === 'start'
                          ? node.labelX - 4
                          : node.labelX
                    }
                    y2={node.labelY - 3}
                    stroke={isSelected ? '#FBBF24' : '#64748B'}
                    strokeOpacity={isSelected ? 0.85 : 0.45}
                    strokeWidth="0.9"
                  />
                )}

                {isSelected && (
                  <circle
                    cx={node.hubX}
                    cy={node.hubY}
                    r="9"
                    fill="#0B1633"
                    fillOpacity="0.28"
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                  />
                )}

                <circle
                  cx={node.hubX}
                  cy={node.hubY}
                  r={isSelected ? 4.2 : isHovered ? 3.5 : 2.8}
                  fill={isSelected ? '#FFFFFF' : '#F59E0B'}
                  stroke="#0B1633"
                  strokeWidth="1.4"
                />

                <text
                  x={node.labelX}
                  y={node.labelY}
                  textAnchor={node.labelAnchor}
                  fontSize="10"
                  fontWeight={isSelected ? 700 : 500}
                  fill={
                    isSelected
                      ? node.id === 'central' || node.id === 'north-central'
                        ? '#FFFFFF'
                        : '#FBBF24'
                      : node.id === 'central' || node.id === 'north-central'
                        ? '#E2E8F0'
                        : '#CBD5E1'
                  }
                  className="select-none"
                >
                  {node.shortName}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="mt-2 text-xs text-slate-300 text-center">
        Click any province on the map to inspect district coverage.
      </p>
    </div>
  );
}
