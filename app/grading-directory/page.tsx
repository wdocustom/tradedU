import { gradedPros } from "@/components/sample-data";
import { Star } from "lucide-react";

export default function GradingDirectoryPage() {
  return (
    <div className="px-6 pb-16 pt-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="glass">
          <p className="text-xs uppercase tracking-[0.2em] text-brand-100">Directory</p>
          <h1 className="text-3xl font-semibold text-white">Grading Directory</h1>
          <p className="text-sm text-slate-300">Five example contractor profiles. Replace with Supabase data later.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {gradedPros.map((pro) => (
            <div key={pro.name} className="glass">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-white">{pro.name}</p>
                  <p className="text-sm text-slate-300">{pro.summary}</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 text-brand-50">
                  <Star className="h-4 w-4" /> {pro.grade}-Grade
                </div>
              </div>
              <div className="mt-3 grid gap-2 text-sm text-slate-200">
                <p><strong>Pro:</strong> {pro.pro}</p>
                <p><strong>Con:</strong> {pro.con}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
