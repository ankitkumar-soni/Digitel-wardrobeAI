import { GlassCard } from "@/components/ui/GlassCard";

type StatCardProps = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  return (
    <GlassCard className="p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-cyan-200/30">
      <div className="text-3xl font-bold text-white sm:text-4xl">{value}</div>
      <p className="mt-2 text-sm leading-6 text-slate-400">{label}</p>
    </GlassCard>
  );
}
