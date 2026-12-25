import { SchematicVariant } from '../types';

interface ServiceSchematicProps {
  variant: SchematicVariant;
  className?: string;
}

/**
 * Minimalist architectural line-art schematics for technical service tiles
 * beyond the six photographic slots, echoing European automotive engineering press kits.
 */
export function ServiceSchematic({ variant, className = '' }: ServiceSchematicProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-[#111317] schematic-grid ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#1B1E23]/45 via-transparent to-[#090A0C]/90" />
      <svg
        viewBox="0 0 400 280"
        fill="none"
        className="w-full h-full object-contain opacity-65 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      >
        {variant === 'chassis' && (
          <g stroke="currentColor" strokeWidth="1" className="text-white/55">
            <line x1="70" y1="140" x2="330" y2="140" strokeDasharray="4 4" strokeOpacity="0.4" />
            <circle cx="115" cy="140" r="46" />
            <circle cx="115" cy="140" r="24" stroke="#0066FF" strokeOpacity="0.85" />
            <circle cx="285" cy="140" r="46" />
            <circle cx="285" cy="140" r="24" stroke="#0066FF" strokeOpacity="0.85" />
            <path d="M115 94L170 112H230L285 94" />
            <path d="M115 186L170 168H230L285 186" />
            <rect x="170" y="102" width="60" height="76" strokeOpacity="0.5" />
            <line x1="200" y1="54" x2="200" y2="226" strokeOpacity="0.25" />
          </g>
        )}

        {variant === 'xdrive' && (
          <g stroke="currentColor" strokeWidth="1" className="text-white/55">
            <circle cx="200" cy="140" r="68" strokeOpacity="0.3" />
            <circle cx="200" cy="140" r="42" stroke="#0066FF" strokeWidth="1.25" />
            <circle cx="200" cy="140" r="14" />
            <line x1="65" y1="140" x2="158" y2="140" strokeWidth="1.4" />
            <line x1="242" y1="140" x2="335" y2="140" strokeWidth="1.4" />
            <line x1="200" y1="52" x2="200" y2="98" strokeWidth="1.4" />
            <line x1="200" y1="182" x2="200" y2="228" strokeWidth="1.4" />
            <rect x="52" y="114" width="16" height="52" />
            <rect x="332" y="114" width="16" height="52" />
            <rect x="174" y="38" width="52" height="16" />
            <rect x="174" y="226" width="52" height="16" />
            <path d="M170 110L230 170M230 110L170 170" strokeOpacity="0.28" />
          </g>
        )}

        {variant === 'electronics' && (
          <g stroke="currentColor" strokeWidth="1" className="text-white/55">
            <rect x="150" y="96" width="100" height="88" strokeWidth="1.2" />
            <rect x="168" y="114" width="64" height="52" stroke="#0066FF" strokeOpacity="0.85" />
            <path d="M80 114H150M80 140H150M80 166H150" />
            <path d="M250 114H320M250 140H320M250 166H320" />
            <path d="M176 58V96M200 58V96M224 58V96" strokeOpacity="0.6" />
            <path d="M176 184V222M200 184V222M224 184V222" strokeOpacity="0.6" />
            <circle cx="80" cy="114" r="4" fill="#0066FF" stroke="none" />
            <circle cx="320" cy="140" r="4" fill="#0066FF" stroke="none" />
            <circle cx="80" cy="166" r="3" />
            <circle cx="320" cy="114" r="3" />
            <circle cx="320" cy="166" r="3" />
            <circle cx="80" cy="140" r="3" />
          </g>
        )}

        {variant === 'coding' && (
          <g stroke="currentColor" strokeWidth="1" className="text-white/55">
            <rect x="86" y="70" width="228" height="140" strokeOpacity="0.45" />
            <line x1="86" y1="96" x2="314" y2="96" strokeOpacity="0.35" />
            <path d="M114 148L148 124L182 162L218 118L252 146L286 130" stroke="#0066FF" strokeWidth="1.5" />
            <line x1="114" y1="184" x2="210" y2="184" strokeOpacity="0.5" />
            <line x1="226" y1="184" x2="286" y2="184" strokeOpacity="0.25" />
            <circle cx="148" cy="124" r="3" fill="#FFFFFF" stroke="none" />
            <circle cx="218" cy="118" r="3" fill="#FFFFFF" stroke="none" />
            <circle cx="252" cy="146" r="3" fill="#0066FF" stroke="none" />
          </g>
        )}

        {variant === 'climate' && (
          <g stroke="currentColor" strokeWidth="1" className="text-white/55">
            <rect x="110" y="64" width="180" height="152" strokeOpacity="0.25" />
            <path d="M80 100C135 100 145 78 200 78C255 78 265 100 320 100" stroke="#0066FF" strokeWidth="1.35" />
            <path d="M80 140C135 140 145 118 200 118C255 118 265 140 320 140" strokeOpacity="0.7" />
            <path d="M80 180C135 180 145 158 200 158C255 158 265 180 320 180" strokeOpacity="0.45" />
            <line x1="150" y1="64" x2="150" y2="216" strokeOpacity="0.2" />
            <line x1="200" y1="64" x2="200" y2="216" strokeOpacity="0.2" />
            <line x1="250" y1="64" x2="250" y2="216" strokeOpacity="0.2" />
          </g>
        )}

        {variant === 'walnut' && (
          <g stroke="currentColor" strokeWidth="1" className="text-white/55">
            <path d="M74 96H165L200 140L165 184H74" strokeWidth="1.25" />
            <path d="M326 96H235L200 140L235 184H326" strokeWidth="1.25" />
            <line x1="200" y1="62" x2="200" y2="218" stroke="#0066FF" strokeWidth="1.4" />
            <circle cx="118" cy="128" r="2.5" fill="#0066FF" stroke="none" />
            <circle cx="144" cy="144" r="2" fill="#FFFFFF" stroke="none" fillOpacity="0.6" />
            <circle cx="132" cy="160" r="2.5" fill="#0066FF" stroke="none" fillOpacity="0.7" />
            <circle cx="268" cy="128" r="2" fill="#FFFFFF" stroke="none" fillOpacity="0.5" />
            <circle cx="282" cy="154" r="2.5" fill="#0066FF" stroke="none" fillOpacity="0.8" />
          </g>
        )}

        {variant === 'maintenance' && (
          <g stroke="currentColor" strokeWidth="1" className="text-white/55">
            <circle cx="200" cy="140" r="76" strokeOpacity="0.3" />
            <circle cx="200" cy="140" r="56" strokeDasharray="3 5" strokeOpacity="0.6" />
            <path d="M200 64V84M200 196V216M124 140H144M256 140H276" strokeOpacity="0.6" />
            <path d="M200 140L240 108" stroke="#0066FF" strokeWidth="1.6" />
            <circle cx="200" cy="140" r="5" fill="#0066FF" stroke="none" />
            <path d="M148 184H252" strokeOpacity="0.25" />
          </g>
        )}

        {(variant === 'diagnostics' || variant === 'engine' || variant === 'brakes') && (
          <g stroke="currentColor" strokeWidth="1" className="text-white/55">
            <circle cx="200" cy="140" r="64" stroke="#0066FF" strokeOpacity="0.75" />
            <circle cx="200" cy="140" r="36" strokeOpacity="0.5" />
            <line x1="90" y1="140" x2="310" y2="140" strokeOpacity="0.3" />
            <line x1="200" y1="48" x2="200" y2="232" strokeOpacity="0.3" />
          </g>
        )}
      </svg>
    </div>
  );
}
