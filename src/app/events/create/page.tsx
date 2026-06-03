import CreateEventForm from "@/components/events/CreateEventForm";

export default function CreateEventPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
          Нова подія
        </p>
        <h1 className="text-3xl font-semibold">Створити гулянку</h1>
        <p className="text-sm text-muted-foreground">
          Додай дату, місце та опис, щоб друзі могли долучитися.
        </p>
      </div>
      <CreateEventForm />
    </div>
  );
}
