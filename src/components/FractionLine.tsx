import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const DEN = 4;

/** Number line from 0 to 1 split in quarters; the student drags the point to explore fractions. */
export function FractionLine() {
  const [num, setNum] = useState(1);
  const trackRef = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);

  const W = 520;
  const PAD = 40;
  const x = (n: number) => PAD + (n / DEN) * (W - 2 * PAD);

  const fromPointer = (e: PointerEvent<SVGSVGElement>) => {
    const rect = trackRef.current!.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const n = Math.round(((px - PAD) / (W - 2 * PAD)) * DEN);
    setNum(Math.max(0, Math.min(DEN, n)));
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") setNum((n) => Math.min(DEN, n + 1));
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") setNum((n) => Math.max(0, n - 1));
  };

  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-4">
      <p className="text-sm text-muted">Mueve el punto para ver cómo cambia la fracción en la recta numérica.</p>
      <svg
        ref={trackRef}
        viewBox={`0 0 ${W} 110`}
        className="mt-2 w-full touch-none select-none"
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e);
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e)}
        onPointerUp={() => (dragging.current = false)}
      >
        <line x1={PAD} x2={W - PAD} y1={54} y2={54} stroke="var(--color-brand-200)" strokeWidth={4} strokeLinecap="round" />
        <rect x={PAD} y={50} width={x(num) - PAD} height={8} rx={4} fill="var(--color-brand-500)" />
        {Array.from({ length: DEN + 1 }, (_, i) => (
          <g key={i}>
            <line x1={x(i)} x2={x(i)} y1={42} y2={66} stroke="var(--color-brand-700)" strokeWidth={2} />
            <text x={x(i)} y={92} textAnchor="middle" fontSize={16} fontWeight={700} fill="var(--color-ink)">
              {i === 0 ? "0" : i === DEN ? "1" : `${i}/${DEN}`}
            </text>
          </g>
        ))}
        <g
          tabIndex={0}
          role="slider"
          aria-label="Numerador"
          aria-valuemin={0}
          aria-valuemax={DEN}
          aria-valuenow={num}
          aria-valuetext={`${num} de ${DEN}`}
          onKeyDown={onKey}
          className="cursor-grab outline-none"
        >
          <circle cx={x(num)} cy={54} r={16} fill="white" stroke="var(--color-brand-600)" strokeWidth={4} />
          <circle cx={x(num)} cy={54} r={6} fill="var(--color-brand-600)" />
        </g>
        <g>
          <rect x={x(num) - 28} y={4} width={56} height={28} rx={14} fill="var(--color-brand-700)" />
          <text x={x(num)} y={23} textAnchor="middle" fontSize={15} fontWeight={800} fill="white">
            {num}/{DEN}
          </text>
        </g>
      </svg>
      <p className="mt-1 text-center text-sm font-semibold text-brand-700">
        {num}/{DEN} {num === 2 ? "= 1/2 — ¡es la misma posición que un medio!" : ""}
      </p>
    </div>
  );
}
