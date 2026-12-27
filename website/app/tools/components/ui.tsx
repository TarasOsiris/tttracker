// Form pieces that the tools share.
import { Minus, Plus } from "lucide-react";
import { useId } from "react";
import { cn } from "~/lib/utils";

export const inputClass =
  "h-11 w-full min-w-0 rounded-xl border border-input bg-background px-3 text-base text-foreground outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring/60 aria-invalid:border-destructive";

export const pillButton =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border bg-card px-4 text-sm font-semibold transition-colors outline-none hover:border-primary/40 hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";
export const primaryButton = cn(pillButton, "border-primary bg-primary text-primary-foreground hover:border-primary hover:bg-primary/90");

export function Field({ label, hint, className, children }: { label: string; hint?: React.ReactNode; className?: string; children: (id: string) => React.ReactNode }) {
  const id = useId();
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      {children(id)}
      {hint && <p className="mt-1.5 text-xs leading-snug text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function TextField({ label, value, onChange, ...props }: Omit<React.ComponentProps<"input">, "onChange" | "value"> & { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <Field label={label}>
      {(id) => <input id={id} type="text" autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} {...props} />}
    </Field>
  );
}

/** An empty field is null, so the visitor can clear it and type a new number. */
export function NumberField({ label, unit, className, value, onChange, step = 1, ...props }: Omit<React.ComponentProps<"input">, "onChange" | "value"> & { label: string; unit?: string; value: number | null; onChange: (value: number | null) => void }) {
  return (
    <Field label={label} className={className}>
      {(id) => (
        <span className="relative block">
          <input
            id={id} type="number" inputMode={Number(step) < 1 ? "decimal" : "numeric"} step={step} value={value ?? ""}
            onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
            className={cn(inputClass, "tabular-nums", unit && "pe-12")} {...props}
          />
          {unit && <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-sm text-muted-foreground">{unit}</span>}
        </span>
      )}
    </Field>
  );
}

export function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  const button = "flex size-11 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-40";
  return (
    <div role="group" aria-label={label} className="min-w-0">
      <p className="mb-1.5 text-sm font-medium">{label}</p>
      <div className="inline-flex items-center rounded-full border border-input bg-background">
        <button type="button" className={button} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={`${label}: fewer`}><Minus className="size-4" /></button>
        <span className="w-8 text-center font-semibold tabular-nums" aria-live="polite">{value}</span>
        <button type="button" className={button} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={`${label}: more`}><Plus className="size-4" /></button>
      </div>
    </div>
  );
}

export type Option<T> = { value: T; label: React.ReactNode; disabled?: boolean };

/** One choice from a few. */
export function Segmented<T extends string | number>({ label, value, options, onChange, hideLabel }: { label: string; value: T; options: Option<T>[]; onChange: (value: T) => void; hideLabel?: boolean }) {
  return (
    <div role="group" aria-label={label} className="min-w-0">
      {!hideLabel && <p className="mb-1.5 text-sm font-medium">{label}</p>}
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o.value} type="button" aria-pressed={o.value === value} disabled={o.disabled} onClick={() => onChange(o.value)}
            className={cn(
              "min-h-11 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-40",
              o.value === value ? "border-primary bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Slider({ label, value, text, min, max, step = 1, onChange, ends }: { label: string; value: number; /** The value in words, for the eye and for screen readers. */ text: string; min: number; max: number; step?: number; onChange: (value: number) => void; ends?: [string, string] }) {
  const id = useId();
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <label htmlFor={id} className="font-medium">{label}</label>
        <output htmlFor={id} className="text-end font-semibold text-primary tabular-nums">{text}</output>
      </div>
      <input
        id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={text}
        onChange={(e) => onChange(Number(e.target.value))} className="tool-range mt-1 w-full"
      />
      {ends && <div className="flex justify-between text-[11px] text-muted-foreground" aria-hidden="true"><span>{ends[0]}</span><span>{ends[1]}</span></div>}
    </div>
  );
}

export function Toggle({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span className="relative h-6 w-10 shrink-0 rounded-full bg-input transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-primary peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-ring/60 dark:peer-checked:after:bg-primary-foreground" />
      <span>
        <span className="block font-medium">{label}</span>
        {hint && <span className="block text-xs text-muted-foreground">{hint}</span>}
      </span>
    </label>
  );
}

export function Stat({ label, value, hint }: { label: string; value: React.ReactNode; hint?: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-2xl bg-secondary px-4 py-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-display text-xl font-extrabold tabular-nums sm:text-2xl">{value}</dd>
      {hint && <dd className="mt-0.5 text-xs leading-snug text-muted-foreground">{hint}</dd>}
    </div>
  );
}
