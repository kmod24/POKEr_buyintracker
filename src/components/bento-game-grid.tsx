"use client";

import { useCallback, useMemo, useState } from "react";

import {
  createEmptyRows,
  type PlayerRow,
} from "@/components/player-action-overlay";
import { PlayersBentoPanel } from "@/components/players-bento-panel";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const lineButtonClass =
  "min-w-[5.5rem] rounded-md border border-neutral-300 !bg-white px-4 py-2 text-sm font-medium !text-black shadow-sm hover:!bg-neutral-100";

const BENTO_GAP_Y = "gap-y-3";
const BENTO_GAP_X = "gap-x-0";
const BENTO_MAX_WIDTH = "max-w-5xl";
/** Desktop only: pulls right tile toward left column; disabled on mobile stack */
const BENTO_RECTANGLE_NUDGE_LEFT_MD = "md:-ml-10";
const BENTO_TILE_FILL = "bg-black/80";

const tileClass = cn(
  "relative min-h-0 min-w-0 overflow-hidden rounded-3xl",
  BENTO_TILE_FILL,
  "ring-1 ring-white/10 shadow-lg backdrop-blur-[2px]",
);

function formatBuyInDisplay(raw: string): string {
  const t = raw.trim();
  if (!t) return "$0";
  if (t.startsWith("$")) return t;
  return `$${t}`;
}

function buildBuyInEntries(rows: PlayerRow[]) {
  return rows
    .map((row, seatIndex) => ({ row, seatIndex }))
    .filter(({ row }) => row.name.trim().length > 0)
    .map(({ row, seatIndex }, i) => ({
      key: seatIndex,
      n: i + 1,
      name: row.name.trim(),
      buyIn: formatBuyInDisplay(row.buyIn),
    }));
}

/** Parse buy-in / add-on text (allows $, commas); invalid → 0 */
function parseMoneyField(raw: string): number {
  const cleaned = raw.trim().replace(/[$,\s]/g, "");
  if (cleaned === "") return 0;
  const n = Number.parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function computePotTotal(rows: PlayerRow[]): number {
  return rows.reduce(
    (sum, row) =>
      sum + parseMoneyField(row.buyIn) + parseMoneyField(row.addon),
    0,
  );
}

const potCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function BentoGameGrid() {
  const [rows, setRows] = useState<PlayerRow[]>(createEmptyRows);
  const [paidBySeat, setPaidBySeat] = useState<Record<number, boolean>>({});

  const onUpdateRow = useCallback(
    (index: number, field: keyof PlayerRow, value: string) => {
      setRows((prev) =>
        prev.map((row, i) =>
          i === index ? { ...row, [field]: value } : row,
        ),
      );
    },
    [],
  );

  const buyInEntries = useMemo(() => buildBuyInEntries(rows), [rows]);

  const potTotal = useMemo(() => computePotTotal(rows), [rows]);

  const clearAllPlayers = useCallback(() => {
    setRows(createEmptyRows());
    setPaidBySeat({});
  }, []);

  const togglePaid = useCallback((seatIndex: number) => {
    setPaidBySeat((prev) => ({
      ...prev,
      [seatIndex]: !prev[seatIndex],
    }));
  }, []);

  return (
    <div
      className={cn(
        "grid w-full",
        BENTO_MAX_WIDTH,
        BENTO_GAP_X,
        BENTO_GAP_Y,
        "grid-cols-1",
        "md:grid-cols-[1fr_2fr] md:grid-rows-2",
        "h-auto min-h-0",
        "md:h-[min(100vh,460px)]",
      )}
    >
      <div className="col-start-1 row-start-1 flex w-full min-h-0 min-w-0 items-center justify-center">
        <div
          className={cn(
            tileClass,
            "mx-auto flex w-full max-w-[min(92vw,380px)] flex-col md:mx-0 md:aspect-square md:h-full md:max-h-full md:max-w-full md:w-auto",
            "aspect-square min-h-0",
          )}
        >
          <div className="shrink-0 px-3 pt-3 text-center">
            <p className="text-sm font-semibold tracking-tight text-white sm:text-base">
              BUY-INS 🏦
            </p>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 pt-2 text-left text-xs leading-relaxed text-white sm:text-sm">
            {buyInEntries.length === 0 ? (
              <p className="text-center text-white/45">No players yet</p>
            ) : (
              <ul className="space-y-1.5">
                {buyInEntries.map((entry) => (
                  <li
                    key={entry.key}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="truncate">
                      {entry.n}) {entry.name} - {entry.buyIn}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => togglePaid(entry.key)}
                      className={cn(
                        "h-6 rounded-md px-2 text-[11px] font-semibold",
                        paidBySeat[entry.key]
                          ? "border-green-500/90 text-green-300 hover:bg-green-500/10"
                          : "border-red-500/90 text-red-300 hover:bg-red-500/10",
                      )}
                    >
                      {paidBySeat[entry.key] ? "Paid" : "Unpaid"}
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="col-start-1 row-start-2 flex w-full min-h-0 min-w-0 items-center justify-center md:row-start-2">
        <div
          className={cn(
            tileClass,
            "mx-auto flex w-full max-w-[min(92vw,380px)] flex-col md:mx-0 md:aspect-square md:h-full md:max-h-full md:max-w-full md:w-auto",
            "aspect-square min-h-0",
          )}
        >
          <div className="shrink-0 px-3 pt-3 text-center">
            <p className="text-sm font-semibold tracking-tight text-white sm:text-base">
              POT AMOUNT 💰
            </p>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center px-2 pb-4 pt-2">
            <p className="text-center text-3xl font-bold tabular-nums tracking-tight text-white sm:text-4xl">
              {potCurrency.format(potTotal)}
            </p>
          </div>
        </div>
      </div>

      <div
        className={cn(
          tileClass,
          "col-start-1 row-start-3 flex w-full min-h-[min(52dvh,520px)] flex-col md:col-start-2 md:row-span-2 md:row-start-1 md:min-h-0",
          BENTO_RECTANGLE_NUDGE_LEFT_MD,
          "h-auto md:h-full",
        )}
      >
        <PlayersBentoPanel
          lineButtonClass={lineButtonClass}
          rows={rows}
          onUpdateRow={onUpdateRow}
          onClearAllPlayers={clearAllPlayers}
        />
      </div>
    </div>
  );
}
