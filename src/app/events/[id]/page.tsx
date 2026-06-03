import Link from "next/link";
import { format, parseISO } from "date-fns";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import EventAttendance from "@/components/events/EventAttendance";
import { getEventById } from "@/lib/data";

interface EventDetailsPageProps {
  params: {
    id: string;
  };
}

export default function EventDetailsPage({ params }: EventDetailsPageProps) {
  const event = getEventById(params.id);

  if (!event) {
    return (
      <div className="space-y-6">
        <p className="text-lg font-semibold text-white">Подія не знайдена</p>
        <Link href="/events" className="text-primary hover:underline">
          Назад до списку подій
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft size={16} /> Повернутися до подій
        </Link>
      </div>

      <Card className="space-y-6 p-6">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Деталі події
          </p>
          <h1 className="text-3xl font-semibold">{event.title}</h1>
          <div className="grid gap-2 sm:grid-cols-3">
            <p className="text-sm text-muted-foreground">
              Дата: {format(parseISO(event.date), "dd.MM.yyyy")}
            </p>
            <p className="text-sm text-muted-foreground">Час: {event.time}</p>
            <p className="text-sm text-muted-foreground">
              Місце: {event.place}
            </p>
          </div>
          <p className="text-sm leading-6 text-foreground">
            {event.description}
          </p>
          <p className="text-sm text-muted-foreground">
            Створив: {event.createdBy}
          </p>
        </div>
      </Card>

      <EventAttendance event={event} />
    </div>
  );
}
