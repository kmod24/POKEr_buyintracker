"use client";

import Image from "next/image";

import {
  PlayerActionOverlay,
  type PlayerRow,
} from "@/components/player-action-overlay";

const RICEBALL_LINE_ASSETS = [
  "/images/poke1.PNG",
  "/images/riceball.PNG",
  "/images/poke2.PNG",
  "/images/avocado.PNG",
  "/images/cucumber.PNG",
  "/images/riceball.PNG",
] as const;

const RICEBALL_LINE_ITEMS = Array.from(
  { length: 7 },
  (_, i) => RICEBALL_LINE_ASSETS[i % RICEBALL_LINE_ASSETS.length],
);

const RICEBALL_LINE_SPLIT_INDEX = 3;

const POKE_INTRINSIC = { width: 2160, height: 1620 };
const POKE_DISPLAY_WIDTH_PX = 72;
const RICEBALL_LINE_WIDTH_PX = 84;

function pokeSrcForSlot(index: number, row: PlayerRow): string {
  const hasPlayer = row.name.trim().length > 0;
  if (hasPlayer) {
    return index % 2 === 0 ? "/images/poke1.PNG" : "/images/poke2.PNG";
  }
  return index % 2 === 0 ? "/images/emptypoke1.PNG" : "/images/emptypoke2.PNG";
}

type PlayersBentoPanelProps = {
  lineButtonClass: string;
  rows: PlayerRow[];
  onUpdateRow: (index: number, field: keyof PlayerRow, value: string) => void;
  onClearAllPlayers: () => void;
};

export function PlayersBentoPanel({
  lineButtonClass,
  rows,
  onUpdateRow,
  onClearAllPlayers,
}: PlayersBentoPanelProps) {
  return (
    <>
      <h1 className="w-full px-4 pt-4 text-center text-xl font-semibold tracking-tight text-white sm:text-3xl">
        PLAYERS 👤
      </h1>
      <div className="flex flex-1 min-h-0 flex-col">
        <div className="flex-1 min-h-0 flex items-center justify-center px-3">
          <div className="grid grid-cols-5 place-items-center gap-2">
            {rows.map((row, i) => (
              <Image
                key={`poke-slot-${i}`}
                src={pokeSrcForSlot(i, row)}
                alt={
                  row.name.trim()
                    ? `Seat ${i + 1}: ${row.name.trim()}`
                    : `Empty seat ${i + 1}`
                }
                width={POKE_INTRINSIC.width}
                height={POKE_INTRINSIC.height}
                className="h-auto max-w-[min(16vw,72px)] object-contain"
                style={{ width: `${POKE_DISPLAY_WIDTH_PX}px` }}
                sizes={`${POKE_DISPLAY_WIDTH_PX}px`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-row items-center justify-center gap-10 px-2">
          <PlayerActionOverlay
            triggerLabel="add / edit players"
            triggerClassName={lineButtonClass}
            rows={rows}
            onUpdateRow={onUpdateRow}
            onClearAllPlayers={onClearAllPlayers}
          />
        </div>

        <div className="flex-1 min-h-0 flex items-end justify-center px-3 pb-5">
          <div className="flex flex-row flex-wrap items-center justify-center gap-2">
            {RICEBALL_LINE_ITEMS.slice(0, RICEBALL_LINE_SPLIT_INDEX).map(
              (src, i) => (
                <Image
                  key={`line-left-${src}-${i}`}
                  src={src}
                  alt="Line asset"
                  width={POKE_INTRINSIC.width}
                  height={POKE_INTRINSIC.height}
                  className="h-auto max-w-[min(18vw,84px)] object-contain"
                  style={{ width: `${RICEBALL_LINE_WIDTH_PX}px` }}
                  sizes={`${RICEBALL_LINE_WIDTH_PX}px`}
                />
              ),
            )}
            {RICEBALL_LINE_ITEMS.slice(RICEBALL_LINE_SPLIT_INDEX).map(
              (src, i) => (
                <Image
                  key={`line-right-${src}-${i}`}
                  src={src}
                  alt="Line asset"
                  width={POKE_INTRINSIC.width}
                  height={POKE_INTRINSIC.height}
                  className="h-auto max-w-[min(18vw,84px)] object-contain"
                  style={{ width: `${RICEBALL_LINE_WIDTH_PX}px` }}
                  sizes={`${RICEBALL_LINE_WIDTH_PX}px`}
                />
              ),
            )}
          </div>
        </div>
      </div>
    </>
  );
}
