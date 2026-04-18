import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/components/ui/utils";

type SeatStatus = "available" | "occupied" | "selected" | "reserved";

interface Seat {
  id: string;
  label: string;
  status: SeatStatus;
}

interface Table {
  id: string;
  name: string;
  capacity: number;
  seats: Seat[];
  zone: string;
}

interface SeatSelectionProps {
  onSeatConfirm: (tableId: string, seatId: string) => void;
}

const TABLES: Table[] = [
  {
    id: "t1",
    name: "Table 1",
    capacity: 4,
    zone: "Window",
    seats: [
      { id: "t1-s1", label: "A", status: "available" },
      { id: "t1-s2", label: "B", status: "occupied" },
      { id: "t1-s3", label: "C", status: "available" },
      { id: "t1-s4", label: "D", status: "available" },
    ],
  },
  {
    id: "t2",
    name: "Table 2",
    capacity: 2,
    zone: "Window",
    seats: [
      { id: "t2-s1", label: "A", status: "occupied" },
      { id: "t2-s2", label: "B", status: "occupied" },
    ],
  },
  {
    id: "t3",
    name: "Table 3",
    capacity: 6,
    zone: "Center",
    seats: [
      { id: "t3-s1", label: "A", status: "available" },
      { id: "t3-s2", label: "B", status: "available" },
      { id: "t3-s3", label: "C", status: "reserved" },
      { id: "t3-s4", label: "D", status: "available" },
      { id: "t3-s5", label: "E", status: "occupied" },
      { id: "t3-s6", label: "F", status: "available" },
    ],
  },
  {
    id: "t4",
    name: "Table 4",
    capacity: 4,
    zone: "Center",
    seats: [
      { id: "t4-s1", label: "A", status: "available" },
      { id: "t4-s2", label: "B", status: "reserved" },
      { id: "t4-s3", label: "C", status: "available" },
      { id: "t4-s4", label: "D", status: "available" },
    ],
  },
  {
    id: "t5",
    name: "Table 5",
    capacity: 2,
    zone: "Bar",
    seats: [
      { id: "t5-s1", label: "A", status: "available" },
      { id: "t5-s2", label: "B", status: "available" },
    ],
  },
  {
    id: "t6",
    name: "Table 6",
    capacity: 4,
    zone: "Bar",
    seats: [
      { id: "t6-s1", label: "A", status: "occupied" },
      { id: "t6-s2", label: "B", status: "occupied" },
      { id: "t6-s3", label: "C", status: "available" },
      { id: "t6-s4", label: "D", status: "occupied" },
    ],
  },
];

const ZONES = ["All", "Window", "Center", "Bar"];

const seatStatusStyles: Record<SeatStatus, string> = {
  available:
    "bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-400 cursor-pointer transition-all",
  occupied:
    "bg-red-50 border-red-200 text-red-400 cursor-not-allowed opacity-60",
  reserved:
    "bg-amber-50 border-amber-200 text-amber-500 cursor-not-allowed opacity-70",
  selected:
    "bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-200 ring-2 ring-orange-300 ring-offset-1 cursor-pointer scale-105",
};

export default function SeatSelection({ onSeatConfirm }: SeatSelectionProps) {
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [selectedSeatId, setSelectedSeatId] = useState<string | null>(null);
  const [activeZone, setActiveZone] = useState("All");

  const filteredTables =
    activeZone === "All"
      ? TABLES
      : TABLES.filter((t) => t.zone === activeZone);

  const selectedTable = TABLES.find((t) => t.id === selectedTableId);
  const selectedSeat = selectedTable?.seats.find(
    (s) => s.id === selectedSeatId
  );

  const handleSeatClick = (tableId: string, seat: Seat) => {
    if (seat.status === "occupied" || seat.status === "reserved") return;
    if (selectedSeatId === seat.id) {
      setSelectedSeatId(null);
      setSelectedTableId(null);
    } else {
      setSelectedTableId(tableId);
      setSelectedSeatId(seat.id);
    }
  };

  const handleConfirm = () => {
    if (selectedTableId && selectedSeatId) {
      onSeatConfirm(selectedTableId, selectedSeatId);
    }
  };

  const availableCount = (table: Table) =>
    table.seats.filter((s) => s.status === "available").length;

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      {/* Header */}
      <div className="bg-white border-b border-stone-200 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-stone-900 tracking-tight">
              Choose Your Seat
            </h1>
            <p className="text-sm text-stone-500 mt-0.5">
              Pick an available spot to place your order
            </p>
          </div>
          {selectedSeat && selectedTable && (
            <div className="text-right">
              <p className="text-xs text-stone-500 uppercase tracking-wider font-medium">
                Selected
              </p>
              <p className="text-sm font-semibold text-stone-800">
                {selectedTable.name} · Seat {selectedSeat.label}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-6 space-y-6">
        {/* Legend */}
        <div className="flex items-center gap-5 text-xs text-stone-500">
          {[
            { color: "bg-emerald-400", label: "Available" },
            { color: "bg-red-300", label: "Occupied" },
            { color: "bg-amber-300", label: "Reserved" },
            { color: "bg-orange-500", label: "Your seat" },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className={`w-3 h-3 rounded-full ${color}`} />
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* Zone Filter */}
        <div className="flex gap-2">
          {ZONES.map((zone) => (
            <button
              key={zone}
              onClick={() => setActiveZone(zone)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium border transition-all",
                activeZone === zone
                  ? "bg-stone-900 text-white border-stone-900"
                  : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"
              )}
            >
              {zone}
            </button>
          ))}
        </div>

        {/* Tables */}
        <div className="space-y-4">
          {filteredTables.map((table) => {
            const avail = availableCount(table);
            const isFull = avail === 0;
            const isActiveTable = selectedTableId === table.id;

            return (
              <div
                key={table.id}
                className={cn(
                  "bg-white rounded-2xl border p-5 transition-all",
                  isActiveTable
                    ? "border-orange-300 shadow-sm shadow-orange-100"
                    : "border-stone-200"
                )}
              >
                {/* Table header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-semibold",
                        isFull
                          ? "bg-stone-100 text-stone-400"
                          : "bg-orange-50 text-orange-600"
                      )}
                    >
                      {table.name.replace("Table ", "")}
                    </div>
                    <div>
                      <p className="font-semibold text-stone-800 text-sm">
                        {table.name}
                      </p>
                      <p className="text-xs text-stone-400">
                        {table.zone} Zone · {table.capacity} seats
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className={cn(
                      "text-xs font-medium",
                      isFull
                        ? "bg-red-50 text-red-500"
                        : "bg-emerald-50 text-emerald-600"
                    )}
                  >
                    {isFull ? "Full" : `${avail} free`}
                  </Badge>
                </div>

                {/* Seats grid */}
                <div className="flex flex-wrap gap-2">
                  {table.seats.map((seat) => {
                    const isThisSelected = selectedSeatId === seat.id;
                    const displayStatus: SeatStatus = isThisSelected
                      ? "selected"
                      : seat.status;
                    return (
                      <button
                        key={seat.id}
                        onClick={() => handleSeatClick(table.id, seat)}
                        disabled={
                          seat.status === "occupied" ||
                          seat.status === "reserved"
                        }
                        className={cn(
                          "w-11 h-11 rounded-xl border-2 text-sm font-semibold transition-all duration-150",
                          seatStatusStyles[displayStatus]
                        )}
                        title={`Seat ${seat.label} — ${seat.status}`}
                      >
                        {seat.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sticky confirm bar */}
      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-6 py-4 transition-all duration-300",
          selectedSeatId
            ? "translate-y-0 opacity-100"
            : "translate-y-full opacity-0"
        )}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div>
            {selectedTable && selectedSeat && (
              <>
                <p className="text-xs text-stone-500 uppercase tracking-wider font-medium">
                  Your selection
                </p>
                <p className="text-sm font-semibold text-stone-900">
                  {selectedTable.name} · Seat {selectedSeat.label} ·{" "}
                  {selectedTable.zone} Zone
                </p>
              </>
            )}
          </div>
          <Button
            onClick={handleConfirm}
            className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-6 font-semibold shadow-sm shadow-orange-200 transition-all active:scale-95"
          >
            Confirm Seat →
          </Button>
        </div>
      </div>
    </div>
  );
}
