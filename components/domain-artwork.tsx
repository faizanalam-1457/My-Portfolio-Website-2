'use client';
import type { Domain } from '../lib/domains';
import { DomainIcon } from './career';
import { useVisibleMotion } from './motion-kit';

const topology = [
  [30, 92],
  [108, 36],
  [139, 112],
  [244, 66],
  [228, 162],
  [62, 165],
  [290, 142],
];
const connections = [
  [0, 1],
  [0, 2],
  [0, 5],
  [1, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [2, 5],
  [3, 6],
  [4, 6],
  [4, 5],
];
const facial = [
  [91, 83],
  [128, 65],
  [175, 66],
  [214, 87],
  [106, 104],
  [145, 107],
  [166, 107],
  [203, 105],
  [155, 124],
  [112, 150],
  [156, 160],
  [199, 147],
];
export function DomainArtwork({ domain }: { domain: Domain }) {
  const { ref, active } = useVisibleMotion<HTMLDivElement>();
  const network = domain.id === 'ai-ml' || domain.id === 'cyber-security';
  return (
    <div className="domain-hero-art domain-artwork" ref={ref} data-visible={active} aria-hidden="true">
      <i />
      <i />
      <i />
      <svg viewBox="0 0 320 205" className="domain-illustration">
        {network && (
          <g>
            {connections.map(([from, to], i) => (
              <line
                key={i}
                x1={topology[from][0]}
                x2={topology[to][0]}
                y1={topology[from][1]}
                y2={topology[to][1]}
                className="domain-connection"
                style={{ animationDelay: `${i * 0.13}s` }}
              />
            ))}
            {topology.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === 2 ? 8 : 4} className="domain-mark" />
            ))}
          </g>
        )}
        {domain.id === 'data-analytics' && (
          <g>
            <path d="M37 43v123h249" className="domain-gridline" />
            {[39, 58, 43, 82, 76, 115, 99, 135].map((height, i) => (
              <rect
                key={i}
                x={50 + i * 29}
                y={165 - height}
                width="17"
                height={height}
                rx="3"
                className="domain-bar"
                style={{ animationDelay: `${i * 0.11}s` }}
              />
            ))}
            <polyline
              points="50,126 78,109 109,119 138,88 166,84 194,52 225,70 274,38"
              className="domain-connection"
            />
          </g>
        )}
        {domain.id === 'full-stack' && (
          <g>
            {['UI', 'API', 'Service', 'DB'].map((label, i) => (
              <g key={label}>
                <rect x={14 + i * 75} y="85" width="64" height="43" rx="7" className="domain-node-box" />
                <text x={46 + i * 75} y="111" textAnchor="middle" className="domain-text">
                  {label}
                </text>
                {i < 3 && <path d={`M${78 + i * 75} 106h10`} className="domain-connection" />}
              </g>
            ))}
          </g>
        )}
        {domain.id === 'computer-vision' && (
          <g>
            <path
              d="M73 77V47h32 M237 77V47h-32 M73 127v32h32 M237 127v32h-32"
              className="domain-connection"
            />
            <polyline
              points={facial.map((pair) => pair.join(',')).join(' ')}
              className="domain-gridline"
            />
            {facial.map(([x, y], i) => (
              <circle className="domain-mark" key={i} cx={x} cy={y} r="3" />
            ))}
          </g>
        )}
        {domain.id === 'software-engineering' && (
          <g>
            <rect x="42" y="45" width="236" height="120" rx="12" className="domain-node-box" />
            <path d="M42 73h235 M68 105l15 10-15 10 M96 126h33" className="domain-connection" />
            {[48, 32, 60, 42, 69].map((height, i) => (
              <rect
                key={i}
                x={154 + i * 19}
                y={145 - height}
                width="12"
                height={height}
                rx="3"
                className="domain-bar"
                style={{ animationDelay: `${i * 0.12}s` }}
              />
            ))}
          </g>
        )}
      </svg>
      {network && (
        <div className="domain-art-emblem">
          <DomainIcon domain={domain} size={34} />
        </div>
      )}
    </div>
  );
}
