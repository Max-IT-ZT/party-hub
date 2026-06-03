import Link from "next/link";
import { format, parseISO } from "date-fns";
import { CalendarDays } from "lucide-react";
import { Card } from "@/components/ui/card";
import { events } from "@/lib/data";

function formatDate(dateString: string) {
  return format(parseISO(dateString), "dd.MM.yyyy");
}

export default function CalendarPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-slate-400">
            Календар
          </p>
          <h1 className="text-3xl font-semibold text-white">План подій</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Швидко переглядайте всі наступні гулянки та дату їх проведення.
          </p>
        </div>
        <Link
          href="/events"
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-primary hover:bg-primary/10"
        >
          Перейти до подій
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
        <Card className="space-y-6 border-white/10 bg-slate-900/80 p-6 text-white">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <CalendarDays size={20} />
            </div>
            <div>
              <p className="text-sm text-slate-400">Заплановано подій</p>
              <p className="text-2xl font-semibold text-white">
                {events.length}
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="rounded-3xl border border-white/10 bg-slate-950/80 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-white">{event.title}</p>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                    {event.time}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-400">
                  {formatDate(event.date)} • {event.place}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4 border-white/10 bg-slate-900/80 p-6 text-white">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-400">
            Наступні кроки
          </p>
          <div className="grid gap-4">
            {events.map((event) => (
              <div key={event.id} className="rounded-3xl bg-slate-950/80 p-4">
                <p className="font-semibold text-white">{event.title}</p>
                <p className="mt-1 text-sm text-slate-400">
                  {formatDate(event.date)} • {event.time}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
