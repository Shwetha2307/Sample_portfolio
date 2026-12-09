export function ProjectArtwork({ variant, featured = false }) {
  const heightClass = featured ? 'h-64 lg:h-full lg:min-h-[300px]' : 'h-48';

  return (
    <div
      className={`relative w-full overflow-hidden border-b border-white/[0.06] bg-[#0C0C0F] ${
        featured ? 'lg:border-b-0 lg:border-r' : ''
      } ${heightClass}`}
    >
      {/* Subtle inner radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(circle at 65% 35%, rgba(167, 139, 250, 0.14), transparent 62%)',
        }}
      />

      {variant === 'kitchenguard' && (
        <svg
          viewBox="0 0 480 280"
          fill="none"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          {/* Subtle coordinate rings (LPG & thermal sensor zone) */}
          <circle cx="170" cy="140" r="92" stroke="white" strokeOpacity="0.06" strokeDasharray="3 5" />
          <circle cx="170" cy="140" r="62" stroke="#A78BFA" strokeOpacity="0.22" />
          <circle cx="170" cy="140" r="32" stroke="#A78BFA" strokeOpacity="0.45" />
          <circle cx="170" cy="140" r="6" fill="#A78BFA" />
          <circle cx="170" cy="140" r="14" fill="#A78BFA" fillOpacity="0.16" />

          {/* Sensor stream paths into Random Forest nodes */}
          <path d="M176 140 H260 L300 92 H372" stroke="#A78BFA" strokeOpacity="0.55" strokeWidth="1.5" />
          <path d="M260 140 H372" stroke="white" strokeOpacity="0.22" strokeWidth="1.2" />
          <path d="M260 140 L300 188 H372" stroke="white" strokeOpacity="0.18" strokeWidth="1.2" />

          {/* Decision tree / classifier nodes */}
          <rect x="242" y="128" width="24" height="24" rx="6" fill="#141418" stroke="#A78BFA" strokeOpacity="0.7" />
          <circle cx="300" cy="92" r="5" fill="#C4B5FD" />
          <circle cx="300" cy="188" r="4" fill="#71717A" />

          {/* Output classification pills */}
          <rect x="372" y="79" width="76" height="26" rx="13" fill="#A78BFA" fillOpacity="0.14" stroke="#A78BFA" strokeOpacity="0.55" />
          <text x="410" y="96" textAnchor="middle" fill="#E9D5FF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            RISK: LOW
          </text>

          <rect x="372" y="127" width="76" height="26" rx="13" fill="#141418" stroke="white" strokeOpacity="0.12" />
          <text x="410" y="144" textAnchor="middle" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            LPG · PPM
          </text>

          <rect x="372" y="175" width="76" height="26" rx="13" fill="#141418" stroke="white" strokeOpacity="0.12" />
          <text x="410" y="192" textAnchor="middle" fill="#71717A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            THERMAL
          </text>

          <text x="28" y="34" fill="#71717A" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.4">
            RANDOM FOREST · TELEMETRY PIPELINE
          </text>
        </svg>
      )}

      {variant === 'ctrack' && (
        <svg
          viewBox="0 0 420 210"
          fill="none"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          {/* Baseline grid */}
          <line x1="28" y1="164" x2="392" y2="164" stroke="white" strokeOpacity="0.1" />
          <line x1="28" y1="120" x2="392" y2="120" stroke="white" strokeOpacity="0.05" strokeDasharray="3 4" />
          <line x1="28" y1="76" x2="392" y2="76" stroke="white" strokeOpacity="0.05" strokeDasharray="3 4" />

          {/* Machine power bars */}
          {[
            { x: 46, h: 48, active: false },
            { x: 82, h: 72, active: false },
            { x: 118, h: 98, active: true },
            { x: 154, h: 64, active: false },
            { x: 190, h: 86, active: true },
            { x: 226, h: 52, active: false },
          ].map((bar) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={164 - bar.h}
              width="22"
              height={bar.h}
              rx="4"
              fill={bar.active ? '#A78BFA' : '#FFFFFF'}
              fillOpacity={bar.active ? 0.32 : 0.08}
              stroke={bar.active ? '#A78BFA' : '#FFFFFF'}
              strokeOpacity={bar.active ? 0.65 : 0.12}
            />
          ))}

          {/* Carbon conversion curve */}
          <path
            d="M42 132 C98 118, 130 62, 198 78 C242 88, 286 112, 376 62"
            stroke="#C4B5FD"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="376" cy="62" r="4.5" fill="#A78BFA" />
          <circle cx="376" cy="62" r="11" fill="#A78BFA" fillOpacity="0.18" />

          {/* CO2e readout */}
          <rect x="278" y="106" width="108" height="44" rx="10" fill="#141418" stroke="#A78BFA" strokeOpacity="0.35" />
          <text x="292" y="124" fill="#71717A" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            FOOTPRINT
          </text>
          <text x="292" y="140" fill="#FAFAFA" fontSize="11" fontFamily="JetBrains Mono, monospace">
            kWh → kg CO2e
          </text>
        </svg>
      )}

      {variant === 'aeris' && (
        <svg
          viewBox="0 0 420 210"
          fill="none"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          {/* Geofence polygon */}
          <polygon
            points="92,48 256,38 308,118 228,174 78,148"
            fill="#A78BFA"
            fillOpacity="0.06"
            stroke="#A78BFA"
            strokeOpacity="0.45"
            strokeDasharray="4 4"
          />
          {/* Telemetry crosshair target */}
          <circle cx="192" cy="108" r="30" stroke="white" strokeOpacity="0.16" />
          <line x1="192" y1="68" x2="192" y2="148" stroke="white" strokeOpacity="0.12" />
          <line x1="152" y1="108" x2="232" y2="108" stroke="white" strokeOpacity="0.12" />
          <circle cx="192" cy="108" r="4.5" fill="#A78BFA" />

          {/* Corner CV bracket markers */}
          <path d="M168 88 H176 M168 88 V96" stroke="#C4B5FD" strokeWidth="1.5" />
          <path d="M216 88 H208 M216 88 V96" stroke="#C4B5FD" strokeWidth="1.5" />
          <path d="M168 128 H176 M168 128 V120" stroke="#C4B5FD" strokeWidth="1.5" />
          <path d="M216 128 H208 M216 128 V120" stroke="#C4B5FD" strokeWidth="1.5" />

          {/* Audit log card */}
          <rect x="282" y="42" width="112" height="122" rx="10" fill="#141418" stroke="white" strokeOpacity="0.1" />
          <text x="294" y="62" fill="#A78BFA" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            AUDIT LOG
          </text>
          <line x1="294" y1="74" x2="380" y2="74" stroke="white" strokeOpacity="0.08" />
          <rect x="294" y="86" width="76" height="6" rx="3" fill="white" fillOpacity="0.22" />
          <rect x="294" y="102" width="58" height="6" rx="3" fill="#A78BFA" fillOpacity="0.45" />
          <rect x="294" y="118" width="84" height="6" rx="3" fill="white" fillOpacity="0.14" />
          <rect x="294" y="134" width="66" height="6" rx="3" fill="white" fillOpacity="0.14" />
        </svg>
      )}

      {variant === 'yolo' && (
        <svg
          viewBox="0 0 420 210"
          fill="none"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          {/* Road lane guides */}
          <line x1="24" y1="105" x2="396" y2="105" stroke="white" strokeOpacity="0.09" strokeDasharray="8 6" />
          <line x1="24" y1="54" x2="396" y2="54" stroke="white" strokeOpacity="0.07" />
          <line x1="24" y1="156" x2="396" y2="156" stroke="white" strokeOpacity="0.07" />

          {/* YOLOv11 detection bounding boxes */}
          <rect x="52" y="64" width="72" height="32" rx="4" stroke="#A78BFA" strokeWidth="1.4" fill="#A78BFA" fillOpacity="0.1" />
          <text x="56" y="59" fill="#C4B5FD" fontSize="8" fontFamily="JetBrains Mono, monospace">
            CAR 0.96
          </text>

          <rect x="156" y="116" width="92" height="34" rx="4" stroke="#A78BFA" strokeWidth="1.4" fill="#A78BFA" fillOpacity="0.14" />
          <text x="160" y="111" fill="#C4B5FD" fontSize="8" fontFamily="JetBrains Mono, monospace">
            BUS 0.93
          </text>

          <rect x="240" y="66" width="56" height="28" rx="4" stroke="white" strokeOpacity="0.35" fill="white" fillOpacity="0.05" />
          <text x="244" y="61" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono, monospace">
            VAN 0.91
          </text>

          {/* Adaptive signal timing widget */}
          <rect x="326" y="54" width="66" height="102" rx="12" fill="#141418" stroke="white" strokeOpacity="0.12" />
          <circle cx="359" cy="80" r="8" fill="white" fillOpacity="0.12" />
          <circle cx="359" cy="105" r="8" fill="white" fillOpacity="0.12" />
          <circle cx="359" cy="130" r="8" fill="#A78BFA" />
          <circle cx="359" cy="130" r="14" fill="#A78BFA" fillOpacity="0.2" />
        </svg>
      )}

      {variant === 'retail' && (
        <svg
          viewBox="0 0 420 210"
          fill="none"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          aria-hidden="true"
        >
          {/* Axes */}
          <line x1="42" y1="168" x2="380" y2="168" stroke="white" strokeOpacity="0.12" />
          <line x1="42" y1="36" x2="42" y2="168" stroke="white" strokeOpacity="0.12" />

          {/* Confidence corridor */}
          <polygon
            points="58,154 364,46 364,76 58,166"
            fill="#A78BFA"
            fillOpacity="0.08"
          />

          {/* Linear Regression fit line */}
          <line x1="58" y1="160" x2="364" y2="60" stroke="#A78BFA" strokeWidth="1.8" />

          {/* Marketplace scatter points */}
          {[
            [86, 148],
            [122, 134],
            [156, 132],
            [194, 110],
            [236, 106],
            [274, 84],
            [316, 78],
            [350, 62],
          ].map(([cx, cy]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="3.5"
              fill="#FAFAFA"
              fillOpacity="0.72"
            />
          ))}

          {/* Predicted point highlight */}
          <circle cx="274" cy="89" r="5" fill="#A78BFA" />
          <circle cx="274" cy="89" r="12" fill="#A78BFA" fillOpacity="0.2" />

          <text x="58" y="52" fill="#71717A" fontSize="9" fontFamily="JetBrains Mono, monospace">
            LINEAR REGRESSION · MARKETPLACE FIT
          </text>
        </svg>
      )}
    </div>
  );
}
