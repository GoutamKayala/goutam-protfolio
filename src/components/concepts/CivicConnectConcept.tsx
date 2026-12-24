import { useState } from 'react';
import { Bell, Home, MessageSquare, Smartphone, Users } from 'lucide-react';

type MobileTab = 'feed' | 'community' | 'updates';

export function CivicConnectConcept() {
  const [tab, setTab] = useState<MobileTab>('feed');

  return (
    <div className="flex h-full flex-col items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 p-4 sm:p-5">
      <div className="mb-3.5 flex w-full flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
        <div className="flex items-center gap-2">
          <Smartphone className="h-4 w-4 shrink-0 text-[#1E40AF]" aria-hidden="true" />
          <span className="font-display text-sm font-bold text-[#0F172A]">
            CivicConnect Android Preview
          </span>
        </div>
        <span className="text-[11px] font-medium text-[#64748B]">Conceptual mobile mockup</span>
      </div>

      {/* Android hardware bezel resting straight and lifting subtly on direct hover */}
      <div className="device-3d-frame relative w-full max-w-[248px] rounded-[28px] border-[6px] border-[#0F172A] bg-white shadow-[0_24px_42px_-20px_rgba(15,23,42,0.38),0_0_0_1px_rgba(15,23,42,0.12)]">
        {/* Punch-hole camera & Android status bar */}
        <div className="flex items-center justify-between px-4 pt-2 pb-1 text-[10px] font-semibold text-slate-600">
          <span className="tabular-nums">9:41</span>
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-[#0F172A]"
          />
          <span>Android</span>
        </div>

        {/* App header */}
        <div className="bg-gradient-to-r from-[#1E40AF] to-[#2563EB] px-3.5 py-2.5 text-white">
          <p className="font-display text-sm font-bold leading-tight">CivicConnect</p>
          <p className="mt-0.5 text-[10px] text-blue-100">
            Civic engagement & community hub
          </p>
        </div>

        {/* Conceptual app screen body */}
        <div className="min-h-[168px] space-y-2 bg-[#F8FAFC] p-2.5">
          {tab === 'feed' && (
            <>
              <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
                <p className="text-[11px] font-bold text-[#0F172A]">Civic Engagement</p>
                <p className="mt-1 text-[10px] leading-relaxed text-[#475569]">
                  Mobile-first platform connecting residents around local community discussions.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
                <p className="text-[11px] font-bold text-[#0F172A]">Community Updates</p>
                <p className="mt-1 text-[10px] leading-relaxed text-[#475569]">
                  Organized feed designed for clear, accessible neighborhood participation.
                </p>
              </div>
            </>
          )}

          {tab === 'community' && (
            <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
              <p className="text-[11px] font-bold text-[#0F172A]">Community Interactions</p>
              <p className="mt-1 text-[10px] leading-relaxed text-[#475569]">
                Dedicated space built to encourage constructive, community-oriented collaboration on Android devices.
              </p>
            </div>
          )}

          {tab === 'updates' && (
            <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
              <p className="text-[11px] font-bold text-[#0F172A]">Project Availability</p>
              <p className="mt-1 text-[10px] leading-relaxed text-[#475569]">
                Android application preview. No public live demo link available.
              </p>
            </div>
          )}
        </div>

        {/* Interactive Android bottom navigation inside device frame */}
        <div className="grid grid-cols-3 border-t border-slate-200 bg-white px-2 py-2">
          <button
            type="button"
            onClick={() => setTab('feed')}
            className={`flex flex-col items-center gap-0.5 rounded-md py-1 text-[10px] font-semibold transition-colors ${
              tab === 'feed' ? 'text-[#1E40AF]' : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </button>
          <button
            type="button"
            onClick={() => setTab('community')}
            className={`flex flex-col items-center gap-0.5 rounded-md py-1 text-[10px] font-semibold transition-colors ${
              tab === 'community' ? 'text-[#1E40AF]' : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            Community
          </button>
          <button
            type="button"
            onClick={() => setTab('updates')}
            className={`flex flex-col items-center gap-0.5 rounded-md py-1 text-[10px] font-semibold transition-colors ${
              tab === 'updates' ? 'text-[#1E40AF]' : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            Info
          </button>
        </div>

        {/* Android gesture pill */}
        <div className="flex justify-center rounded-b-[22px] bg-white pb-2 pt-1">
          <span aria-hidden="true" className="h-1 w-16 rounded-full bg-slate-300" />
        </div>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[#64748B]">
        <MessageSquare className="h-3 w-3 text-[#1E40AF]" aria-hidden="true" />
        Tap tabs inside the phone preview to explore
      </p>
    </div>
  );
}
