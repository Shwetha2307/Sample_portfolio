import { useRef, useState } from 'react';

export function GlowCard({
  children,
  className = '',
  onClick,
  as: Component = 'div',
  ...props
}) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]/90 transition-all duration-500 ease-out hover:border-[#A78BFA]/35 ${className}`}
      {...props}
    >
      {/* Pointer-following subtle soft violet radial sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(520px circle at ${coords.x}px ${coords.y}px, rgba(167, 139, 250, 0.13), transparent 42%)`,
        }}
      />

      {/* Top subtle specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent opacity-60 transition-opacity duration-500 group-hover:via-[#A78BFA]/45 group-hover:opacity-100"
      />

      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
