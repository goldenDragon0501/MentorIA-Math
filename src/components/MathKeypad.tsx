import { Delete, Lightbulb } from "lucide-react";

const keys = ["7", "8", "9", "/", "4", "5", "6", "x", "1", "2", "3", "−", "0", ".", "=", "+"];

type Props = {
  onKey: (k: string) => void;
  onBackspace: () => void;
  onHint: () => void;
  onCheck: () => void;
  canCheck: boolean;
};

export function MathKeypad({ onKey, onBackspace, onHint, onCheck, canCheck }: Props) {
  return (
    <div>
      <div className="grid grid-cols-4 gap-2">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => onKey(k)}
            className={`h-12 rounded-xl text-lg font-bold transition active:scale-95 ${
              /\d|\./.test(k) ? "bg-white text-ink ring-1 ring-brand-100 hover:bg-brand-50" : "bg-brand-100 text-brand-800 hover:bg-brand-200"
            }`}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-[auto_1fr_1.4fr] gap-2">
        <button type="button" onClick={onBackspace} className="btn-secondary px-4" aria-label="Borrar">
          <Delete className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={onHint} className="btn-secondary">
          <Lightbulb className="h-4 w-4" aria-hidden="true" /> Pista
        </button>
        <button type="button" onClick={onCheck} disabled={!canCheck} className="btn-primary">
          Comprobar
        </button>
      </div>
    </div>
  );
}
