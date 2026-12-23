"use client";

import { Building2, Eye, Loader2, Sofa } from "lucide-react";
import { cn } from "@/lib/cn";
import { INTERIOR_STYLES, roomsFor, type InteriorStyle } from "../config/models";

type Props = {
  style: InteriorStyle | null;
  loading: boolean;
  onChange: (style: InteriorStyle | null) => void;
  room: string | null;
  onRoomChange: (room: string | null) => void;
};

/** "Step inside" a residence: each style's model downloads only when it is chosen. */
export function InteriorPicker({ style, loading, onChange, room, onRoomChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2 lg:justify-end">
      <div
        role="group"
        aria-label="Step inside a residence: interior style"
        className="inline-flex flex-wrap items-center rounded-sm border border-line bg-bg/90 p-0.5 backdrop-blur-sm"
      >
        <span className="mono-label inline-flex items-center gap-1.5 px-2 text-muted">
          <Sofa size={13} aria-hidden="true" />
          Interiors
        </span>
        {INTERIOR_STYLES.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={style === s.id}
            onClick={() => onChange(s.id)}
            className={cn(
              "inline-flex min-h-10 items-center gap-1.5 rounded-xs px-2.5 text-[0.8125rem] font-medium transition-colors",
              style === s.id ? "bg-fg text-bg" : "text-muted hover:text-fg",
            )}
          >
            {style === s.id && loading && <Loader2 size={13} className="animate-spin" aria-hidden="true" />}
            {s.label}
          </button>
        ))}
      </div>
      {style && (
        <div
          role="group"
          aria-label="Walk through the residence: choose a room"
          className="inline-flex flex-wrap items-center rounded-sm border border-line bg-bg/90 p-0.5 backdrop-blur-sm"
        >
          <span className="mono-label inline-flex items-center gap-1.5 px-2 text-muted">
            <Eye size={13} aria-hidden="true" />
            View
          </span>
          {[{ id: null, label: "Overview" }, ...roomsFor(style)].map((r) => (
            <button
              key={r.id ?? "overview"}
              type="button"
              aria-pressed={room === r.id}
              onClick={() => onRoomChange(r.id)}
              className={cn(
                "inline-flex min-h-10 items-center rounded-xs px-2.5 text-[0.8125rem] font-medium transition-colors",
                room === r.id ? "bg-fg text-bg" : "text-muted hover:text-fg",
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
      )}
      {style && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-line bg-bg/90 px-3.5 text-[0.875rem] font-medium text-fg transition-colors hover:bg-surface-2"
        >
          <Building2 size={15} aria-hidden="true" />
          Back to building
        </button>
      )}
      <p aria-live="polite" className="sr-only">
        {style ? (loading ? "Loading interior…" : room ? "Standing in the room. Drag to look around." : "Interior loaded. Drag to orbit.") : ""}
      </p>
    </div>
  );
}
