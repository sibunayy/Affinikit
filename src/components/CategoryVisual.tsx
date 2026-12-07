import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface CategoryVisualProps {
  title: string;
  imageSrc?: string;
  visualVariant?: 'palette' | 'uikit' | 'macros' | 'scripts-code';
  className?: string;
}

export function CategoryVisual({
  title,
  imageSrc,
  visualVariant,
  className = '',
}: CategoryVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (visualVariant === 'palette') {
    const columns = [
      ['#d4ff00', '#9ec200', '#5a7000', '#232c00'],
      ['#1B72E8', '#3B82F6', '#93C5FD', '#1E3A8A'],
      ['#A855F7', '#C084FC', '#E9D5FF', '#3B0764'],
      ['#F97316', '#FB923C', '#FED7AA', '#431407'],
      ['#f8f7f4', '#a8a7a3', '#3F3F46', '#141418'],
    ];
    return (
      <div
        className={`flex h-full w-full flex-col justify-between bg-[#0b0b0d] p-4 ${className}`}
        aria-hidden="true"
      >
        <div className="grid flex-1 grid-cols-5 gap-1.5">
          {columns.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-1.5">
              {col.map((hex) => (
                <div
                  key={hex}
                  className="flex-1 border border-[#f8f7f4]/15"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#f8f7f4]/60">
          <span>CMYK / P3 Swatches</span>
          <span>.AFPALETTE</span>
        </div>
      </div>
    );
  }

  if (visualVariant === 'uikit') {
    return (
      <div
        className={`flex h-full w-full flex-col justify-between bg-[#0b0b0d] p-4 ${className}`}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between border-b border-[#f8f7f4]/15 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 bg-[#1B72E8]" />
            <span className="h-2 w-12 bg-[#f8f7f4]/20" />
          </div>
          <span className="h-3 w-10 bg-[#d4ff00]" />
        </div>
        <div className="my-2.5 grid flex-1 grid-cols-3 gap-2">
          <div className="col-span-2 flex flex-col justify-between border border-[#f8f7f4]/15 bg-[#f8f7f4]/[0.03] p-2.5">
            <div className="space-y-1.5">
              <div className="h-2 w-2/3 bg-[#f8f7f4]/40" />
              <div className="h-1.5 w-1/2 bg-[#f8f7f4]/15" />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-7 border border-[#1B72E8]/50 bg-[#1B72E8]/20" />
              <div className="h-7 border border-[#f8f7f4]/15 bg-[#f8f7f4]/5" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex-1 border border-[#f8f7f4]/15 bg-[#f8f7f4]/[0.03] p-2">
              <div className="h-1.5 w-8 bg-[#f8f7f4]/30" />
              <div className="mt-2 h-4 w-full bg-[#f8f7f4]/10" />
            </div>
            <div className="flex-1 border border-[#f8f7f4]/15 bg-[#f8f7f4]/[0.03] p-2">
              <div className="h-1.5 w-6 bg-[#d4ff00]/80" />
              <div className="mt-2 h-4 w-full bg-[#f8f7f4]/10" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#f8f7f4]/60">
          <span>8px Symbol Grid</span>
          <span>.AFDESIGN</span>
        </div>
      </div>
    );
  }

  if (imageSrc && !hasError) {
    return (
      <img
        src={imageSrc}
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-[#0b0b0d] p-4 text-center ${className}`}
    >
      <Layers className="mb-2 h-6 w-6 text-[#d4ff00]" aria-hidden="true" />
      <span className="font-mono text-xs uppercase tracking-wider text-[#f8f7f4]/80">{title}</span>
    </div>
  );
}
