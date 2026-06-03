import Link from "next/link";
import { format, parseISO } from "date-fns";
import { CalendarDays, ShoppingCart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { events, shoppingItems } from "@/lib/data";

export default function DashboardPage() {
  const nextEvent = events[0];
  const totalShopping = shoppingItems.reduce(
    (sum, item) => sum + item.price,
    0,
  );
  const attendance = nextEvent.attendees.reduce(
    (acc, attendee) => {
      acc[attendee.status] += 1;
      return acc;
    },
    { yes: 0, no: 0, maybe: 0 },
  );

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.95fr]">
        <Card className="rounded-[2rem] border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">
                Панель керування
              </p>
              <h1 className="text-3xl font-semibold text-white">Головна</h1>
            </div>
            <Button asChild>
              <Link href="/events/create">Додати подію</Link>
            </Button>
          </div>

          <div className="mt-6 rounded-[1.75rem] bg-slate-950/80 p-6 shadow-sm shadow-black/10">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
              Наступна зустріч
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              {nextEvent.title}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <p className="text-sm text-slate-400">
                {format(parseISO(nextEvent.date), "dd.MM.yyyy")}
              </p>
              <p className="text-sm text-slate-400">{nextEvent.time}</p>
              <p className="text-sm text-slate-400">{nextEvent.place}</p>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-200">
              {nextEvent.description}
            </p>
          </div>
        </Card>

        <div className="grid gap-6">
          <Card className="rounded-[2rem] border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
            <div className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-3xl bg-primary text-primary-foreground">
                <CalendarDays size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Усього подій</p>
                <p className="text-3xl font-semibold text-white">
                  {events.length}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-400">
              Слідкуйте за наступними зустрічами.
            </p>
          </Card>

          <Card className="rounded-[2rem] border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
            <div className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-3xl bg-secondary text-secondary-foreground">
                <Users size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Присутність</p>
                <p className="text-3xl font-semibold text-white">
                  {attendance.yes} / {nextEvent.attendees.length}
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-2 text-sm text-slate-400">
              <p>Будуть: {attendance.yes}</p>
              <p>Не будуть: {attendance.no}</p>
              <p>Ще думають: {attendance.maybe}</p>
            </div>
          </Card>

          <Card className="rounded-[2rem] border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
            <div className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-3xl bg-destructive text-destructive-foreground">
                <ShoppingCart size={22} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Бюджет</p>
                <p className="text-3xl font-semibold text-white">
                  {totalShopping} грн
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-400">
              Приблизно {Math.round(totalShopping / 5)} грн на людину.
            </p>
          </Card>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <Card className="rounded-[2rem] border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
                Плани
              </p>
              <h2 className="text-xl font-semibold text-white">
                Наступні зустрічі
              </h2>
            </div>
            <Link
              href="/events"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-primary hover:bg-primary/10"
            >
              Переглянути всі
            </Link>
          </div>

          <div className="mt-6 grid gap-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="rounded-3xl border border-white/10 bg-slate-950/80 p-4"
              >
                <p className="font-semibold text-white">{event.title}</p>
                <p className="mt-2 text-sm text-slate-400">
                  {format(parseISO(event.date), "dd.MM.yyyy")} • {event.time}
                </p>
                <p className="text-sm text-slate-400">{event.place}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-[2rem] border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
          <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
            Швидко
          </p>
          <h2 className="mt-3 text-xl font-semibold text-white">Закупівлі</h2>
          <p className="mt-4 text-sm text-slate-400">
            Додавайте товари та позначайте куплене одразу після закупівлі.
          </p>
          <div className="mt-6 grid gap-3 text-sm text-slate-200">
            <p>М'ясо: 1200 грн</p>
            <p>Кола: 560 грн</p>
            <p>Вугілля: 300 грн</p>
          </div>
          <Button asChild>
            <Link href="/shopping">Перейти до закупівель</Link>
          </Button>
        </Card>
      </div>
    </div>
  );
}
