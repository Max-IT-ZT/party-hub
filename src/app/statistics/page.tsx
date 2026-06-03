import Link from "next/link";

export default function StatisticsPage() {
  return (
    <div className="space-y-8 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-sm shadow-black/20">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
          Статистика
        </p>
        <h1 className="text-3xl font-semibold text-white">
          Поки що в розробці
        </h1>
        <p className="text-sm text-slate-400">
          Показники відвідувань, покупки та тренди з'являться пізніше.
        </p>
      </div>
      <Link
        href="/dashboard"
        className="text-sm font-medium text-primary hover:underline"
      >
        Повернутися на Dashboard
      </Link>
    </div>
  );
}
