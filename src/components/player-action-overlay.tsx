"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const PLAYER_ROW_COUNT = 10;

const moneyInputClass =
  "h-10 w-full rounded-md border border-black/25 py-0 pl-7 pr-3 text-sm text-black outline-none placeholder:text-black/40 focus:border-black/45";

export type PlayerRow = {
  name: string;
  buyIn: string;
  addon: string;
};

export function createEmptyRows(): PlayerRow[] {
  return Array.from({ length: PLAYER_ROW_COUNT }, () => ({
    name: "",
    buyIn: "",
    addon: "",
  }));
}

type PlayerActionOverlayProps = {
  triggerLabel: string;
  triggerClassName: string;
  rows: PlayerRow[];
  onUpdateRow: (index: number, field: keyof PlayerRow, value: string) => void;
  onClearAllPlayers: () => void;
};

export function PlayerActionOverlay({
  triggerLabel,
  triggerClassName,
  rows,
  onUpdateRow,
  onClearAllPlayers,
}: PlayerActionOverlayProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const overlay =
    open && mounted ? (
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4"
        role="presentation"
        onClick={() => setOpen(false)}
      >
        <div
          className={cn(
            "relative flex aspect-square w-full max-h-[min(85vh,520px)] max-w-[min(85vw,520px)] flex-col rounded-2xl border-2 border-black/50 bg-white p-5 shadow-2xl",
          )}
          role="dialog"
          aria-modal="true"
          aria-labelledby="player-action-dialog-title"
          onClick={(e) => e.stopPropagation()}
        >
          <h2 id="player-action-dialog-title" className="sr-only">
            Player actions
          </h2>
          <div className="relative mb-8 min-h-10 w-full shrink-0">
            <Button
              type="button"
              variant="outline"
              className="absolute left-0 top-0 z-10 rounded-md border-neutral-300 !bg-white !text-black hover:!bg-neutral-100"
              onClick={() => {
                onClearAllPlayers();
              }}
            >
              Clear
            </Button>
            <Button
              type="button"
              variant="outline"
              className="absolute right-0 top-0 z-10 rounded-md border-neutral-300 !bg-white !text-black hover:!bg-neutral-100"
              onClick={() => setOpen(false)}
            >
              Close
            </Button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4 pt-2">
            <div className="grid grid-cols-3 gap-y-6">
              {rows.map((row, rowIndex) => (
                <div
                  key={`row-${rowIndex}`}
                  className="col-span-3 grid grid-cols-3 gap-x-2"
                >
                  <div className="flex min-w-0 flex-col gap-1">
                    <label
                      htmlFor={`player-name-${rowIndex}`}
                      className="text-xs font-semibold text-black/70"
                    >
                      Player name
                    </label>
                    <input
                      id={`player-name-${rowIndex}`}
                      type="text"
                      placeholder="Player name"
                      value={row.name}
                      onChange={(e) =>
                        onUpdateRow(rowIndex, "name", e.target.value)
                      }
                      className="h-10 rounded-md border border-black/25 px-3 text-sm text-black outline-none placeholder:text-black/40 focus:border-black/45"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col gap-1">
                    <label
                      htmlFor={`buy-in-${rowIndex}`}
                      className="text-xs font-semibold text-black/70"
                    >
                      Buy-in amount
                    </label>
                    <div className="relative">
                      <span
                        className="pointer-events-none absolute left-2.5 top-1/2 z-10 -translate-y-1/2 text-sm font-medium text-black/45"
                        aria-hidden
                      >
                        $
                      </span>
                      <input
                        id={`buy-in-${rowIndex}`}
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="Buy-in amount"
                        value={row.buyIn}
                        onChange={(e) =>
                          onUpdateRow(rowIndex, "buyIn", e.target.value)
                        }
                        className={moneyInputClass}
                      />
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-col gap-1">
                    <label
                      htmlFor={`addon-${rowIndex}`}
                      className="text-xs font-semibold text-black/70"
                    >
                      Add-on
                    </label>
                    <div className="relative">
                      <span
                        className="pointer-events-none absolute left-2.5 top-1/2 z-10 -translate-y-1/2 text-sm font-medium text-black/45"
                        aria-hidden
                      >
                        $
                      </span>
                      <input
                        id={`addon-${rowIndex}`}
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="Add-on"
                        value={row.addon}
                        onChange={(e) =>
                          onUpdateRow(rowIndex, "addon", e.target.value)
                        }
                        className={moneyInputClass}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ) : null;

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className={triggerClassName}
        onClick={() => setOpen(true)}
      >
        {triggerLabel}
      </Button>

      {mounted && overlay ? createPortal(overlay, document.body) : null}
    </>
  );
}
