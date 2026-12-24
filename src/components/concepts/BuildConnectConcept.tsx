import { Briefcase, LayoutDashboard, Users } from 'lucide-react';

export function BuildConnectConcept() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white/80 p-4 sm:p-5">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
        <div className="flex items-center gap-2">
          <LayoutDashboard className="h-4 w-4 shrink-0 text-[#1E40AF]" aria-hidden="true" />
          <span className="font-display text-sm font-bold text-[#0F172A]">
            BuildConnect Dashboard Preview
          </span>
        </div>
        <span className="text-[11px] font-medium text-[#64748B]">Conceptual desktop mockup</span>
      </div>

      {/* Desktop browser frame resting straight and lifting subtly on direct hover */}
      <div className="browser-3d-frame my-auto overflow-hidden rounded-xl border border-slate-300 bg-[#F8FAFC] shadow-[0_22px_38px_-20px_rgba(15,23,42,0.28)]">
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-3.5 py-2">
          <span className="truncate rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] text-[#334155]">
            buildconnect-app-fy9q.onrender.com
          </span>
        </div>

        <div className="grid sm:grid-cols-12">
          {/* Minimal sidebar */}
          <div className="border-b border-slate-200 bg-white p-3.5 sm:col-span-4 sm:border-r sm:border-b-0">
            <p className="font-display text-xs font-bold text-[#0F172A]">BuildConnect</p>
            <div className="mt-3 space-y-1.5 text-[11px]">
              <div className="rounded-md bg-[#EFF6FF] px-2.5 py-1.5 font-semibold text-[#1E40AF]">
                Overview
              </div>
              <div className="px-2.5 py-1 text-[#64748B]">Clients</div>
              <div className="px-2.5 py-1 text-[#64748B]">Workers</div>
              <div className="px-2.5 py-1 text-[#64748B]">Coordination</div>
            </div>
          </div>

          {/* Content area */}
          <div className="space-y-3 p-4 sm:col-span-8">
            <div className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                <Users className="h-3.5 w-3.5 text-[#1E40AF]" aria-hidden="true" />
                Client & Worker Management
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[#475569]">
                Centralized web environment built to keep client and worker coordination structured and easy to navigate.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                <Briefcase className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                Construction Interactions
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[#475569]">
                Organizes construction-related interactions and simplifies connecting clients with workers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
