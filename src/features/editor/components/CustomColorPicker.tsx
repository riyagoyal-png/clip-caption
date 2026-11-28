import { useEffect, useState, type PointerEvent } from 'react';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function normalizeHex(input: string): string | null {
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  return null;
}

function hexToHsv(hex: string): { h: number; s: number; v: number } {
  const clean = hex.replace(/^#/, '');
  const r = parseInt(clean.slice(0, 2) || 'ff', 16) / 255;
  const g = parseInt(clean.slice(2, 4) || 'ff', 16) / 255;
  const b = parseInt(clean.slice(4, 6) || 'ff', 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  if (delta > 0) {
    if (max === r) {
      h = ((g - b) / delta) % 6;
    } else if (max === g) {
      h = (b - r) / delta + 2;
    } else {
      h = (r - g) / delta + 4;
    }
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : delta / max;
  const v = max;
  return { h, s, v };
}

function hsvToHex(h: number, s: number, v: number): string {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;

  let rPrime = 0;
  let gPrime = 0;
  let bPrime = 0;

  if (h < 60) {
    rPrime = c;
    gPrime = x;
  } else if (h < 120) {
    rPrime = x;
    gPrime = c;
  } else if (h < 180) {
    gPrime = c;
    bPrime = x;
  } else if (h < 240) {
    gPrime = x;
    bPrime = c;
  } else if (h < 300) {
    rPrime = x;
    bPrime = c;
  } else {
    rPrime = c;
    bPrime = x;
  }

  const toHex = (channel: number) =>
    Math.round((channel + m) * 255)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();

  return `#${toHex(rPrime)}${toHex(gPrime)}${toHex(bPrime)}`;
}

interface CustomColorPickerProps {
  labelPrefix: string;
  color: string;
  onChange: (hex: string) => void;
}

export function CustomColorPicker({ labelPrefix, color, onChange }: CustomColorPickerProps) {
  const parsedHsv = hexToHsv(color);
  const [hue, setHue] = useState(parsedHsv.s > 0 ? parsedHsv.h : 0);

  useEffect(() => {
    const next = hexToHsv(color);
    if (next.s > 0.02) {
      setHue(next.h);
    }
  }, [color]);

  const handleGradientPick = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }
    const sat = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const val = clamp(1 - (event.clientY - rect.top) / rect.height, 0, 1);
    onChange(hsvToHex(hue, sat, val));
  };

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-[0.625rem]">
      <div className="flex items-start justify-between gap-[0.5rem]">
        <div>
          <p className="text-2xs font-medium text-[var(--color-text-primary)]">Custom color</p>
          <p className="text-[0.625rem] text-[var(--color-text-muted)]">
            Drag to mix a precise shade.
          </p>
        </div>
        <span
          aria-label={`${labelPrefix} active swatch`}
          className="h-[1.25rem] w-[1.25rem] shrink-0 rounded-[var(--radius-sm)] border border-[var(--color-border-default)]"
          style={{ backgroundColor: normalizeHex(color) ?? '#FFFFFF' }}
        />
      </div>

      {/* 2D Saturation/Brightness Gradient Surface */}
      <div
        role="slider"
        tabIndex={0}
        aria-label={`${labelPrefix} saturation and brightness`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(parsedHsv.s * 100)}
        aria-valuetext={color}
        onPointerDown={(event) => {
          handleGradientPick(event);
        }}
        onPointerMove={(event) => {
          if (event.buttons === 1) {
            handleGradientPick(event);
          }
        }}
        className="relative mt-[0.5rem] h-[4.75rem] w-full cursor-crosshair overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)]"
        style={{
          backgroundColor: `hsl(${String(hue)}, 100%, 50%)`,
          backgroundImage:
            'linear-gradient(to top, #000000, transparent), linear-gradient(to right, #FFFFFF, transparent)',
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-[0.625rem] w-[0.625rem] -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-full)] border-2 border-[var(--color-text-on-accent)] shadow"
          style={{
            left: `${String(parsedHsv.s * 100)}%`,
            top: `${String((1 - parsedHsv.v) * 100)}%`,
          }}
        />
      </div>

      {/* Hue Slider */}
      <div className="mt-[0.5rem] flex items-center gap-[0.5rem]">
        <span className="text-[0.5625rem] font-semibold tracking-wide text-[var(--color-text-muted)] uppercase">
          HUE
        </span>
        <input
          type="range"
          min={0}
          max={360}
          aria-label={`${labelPrefix} hue`}
          value={hue}
          onChange={(event) => {
            const nextHue = Number(event.target.value);
            setHue(nextHue);
            const sat = parsedHsv.s < 0.05 ? 0.75 : parsedHsv.s;
            const val = parsedHsv.v < 0.1 ? 0.75 : parsedHsv.v;
            onChange(hsvToHex(nextHue, sat, val));
          }}
          className="h-[0.5rem] w-full cursor-pointer appearance-none rounded-[var(--radius-full)]"
          style={{
            background:
              'linear-gradient(to right, #FF0000, #FFFF00, #00FF00, #00FFFF, #0000FF, #FF00FF, #FF0000)',
          }}
        />
      </div>
    </div>
  );
}
