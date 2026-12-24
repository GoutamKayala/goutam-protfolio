import { useState } from 'react';
import { QrCode, Car, TrendingUp } from 'lucide-react';

type SlotStatus = 'available' | 'reserved' | 'occupied';

interface SlotItem {
  id: string;
  status: SlotStatus;
}

const INITIAL_SLOTS: SlotItem[] = [
  { id: 'A1', status: 'occupied' },
  { id: 'A2', status: 'available' },
  { id: 'A3', status: 'reserved' },
  { id: 'A4', status: 'available' },
  { id: 'B1', status: 'available' },
  { id: 'B2', status: 'occupied' },
  { id: 'B3', status: 'available' },
  { id: 'B4', status: 'reserved' },
];

const NEXT_STATUS: Record<SlotStatus, SlotStatus> = {
  available: 'reserved',
  reserved: 'occupied',
  occupied: 'available',
};

const SLOT_STYLES: Record<SlotStatus, string> = {
  available: 'border-emerald-300 bg-emerald-50 text-emerald-900 shadow-[0_2px_0_#a7f3d0] hover:bg-emerald-100',
  reserved: 'border-blue-300 bg-blue-50 text-blue-900 shadow-[0_2px_0_#bfdbfe] hover:bg-blue-100',
  occupied: 'border-slate-300 bg-slate-100 text-slate-600 shadow-[0_2px_0_#cbd5e1] hover:bg-slate-200',
};

export function ParkSmartConcept() {
  const [slots, setSlots] = useState<SlotItem[]>(INITIAL_SLOTS);
  const [activeSlot, setActiveSlot] = useState<string>('A2');

  const toggleSlot = (id: string) => {
    setActiveSlot(id);
    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === id ? { ...slot, status: NEXT_STATUS[slot.status] } : slot,
      ),
    );
  };

  const availableCount = slots.filter((s) => s.status === 'available').length;
  const reservedCount = slots.filter((s) => s.status === 'reserved').length;
  const occupiedCount = slots.filter((s) => s.status === 'occupied').length;
  const selected = slots.find((s) => s.id === activeSlot) ?? slots[0];

  return (
    <div className="browser-3d-frame rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_24px_45px_-26px_rgba(15,23,42,0.28)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <Car className="h-4 w-4 shrink-0 text-[#1E40AF]" aria-hidden="true" />
          <span className="font-display text-sm font-bold text-[#0F172A]">
            ParkSmart Concept Console
          </span>
        </div>
        <span className="text-[11px] font-medium text-[#64748B]">Interactive preview</span>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 sm:col-span-7 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
            <span className="font-semibold text-[#0F172A]">Level 1 · Socket.io Sync</span>
            <span className="text-[#64748B]">Click slot to cycle</span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {slots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => toggleSlot(slot.id)}
                aria-label={`Slot ${slot.id}, status ${slot.status}`}
                className={`flex min-h-[54px] flex-col items-center justify-center rounded-lg border text-xs font-medium transition-transform hover:-translate-y-0.5 ${SLOT_STYLES[slot.status]} ${
                  activeSlot === slot.id ? 'ring-2 ring-[#2563EB]/60' : ''
                }`}
              >
                <span className="font-mono font-semibold">{slot.id}</span>
                <span className="mt-0.5 text-[10px] capitalize">{slot.status}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200 pt-3 text-[11px] text-[#475569] tabular-nums">
            <span>Available: <strong className="text-emerald-700">{availableCount}</strong></span>
            <span>Reserved: <strong className="text-[#1E40AF]">{reservedCount}</strong></span>
            <span>Occupied: <strong className="text-[#0F172A]">{occupiedCount}</strong></span>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:col-span-5">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <div>
              <p className="text-[11px] font-medium text-[#64748B]">Digital Pass</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#0F172A]">
                Slot {selected.id}
              </p>
              <p className="mt-1 text-[11px] font-medium capitalize text-[#1E40AF]">
                {selected.status} · PDF ready
              </p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] shadow-sm">
              <QrCode className="h-7 w-7" aria-hidden="true" />
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium text-[#64748B]">Occupancy View</p>
              <TrendingUp className="h-3.5 w-3.5 text-[#1E40AF]" aria-hidden="true" />
            </div>
            <div className="mt-3 flex h-12 items-end gap-1.5" aria-hidden="true">
              {[38, 62, 54, 80, 68, 92, 74].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-sm ${i === 5 ? 'bg-gradient-to-t from-[#1E40AF] to-[#38BDF8]' : 'bg-slate-300'}`}
                />
              ))}
            </div>
            <p className="mt-2.5 text-[11px] text-[#64748B]">
              Admin revenue & expiry pipeline
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
