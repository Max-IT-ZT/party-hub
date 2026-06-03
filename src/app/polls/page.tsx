import Link from "next/link";

export default function PollsPage() {
  return (
    <div className="space-y-8 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-sm shadow-black/20">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
          Голосування
        </p>
        <h1 className="text-3xl font-semibold text-white">
          Поки що в розробці
        </h1>
        <p className="text-sm text-slate-400">
          Голосування для вибору місця або меню скоро з'явиться тут.
        </p>
      </div>
      <Link
        href="/events"
        className="text-sm font-medium text-primary hover:underline"
      >
        Повернутися до подій
      </Link>
    </div>
  );
}
