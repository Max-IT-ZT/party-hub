"use client";

import Link from "next/link";
import { useState } from "react";
import { format, parseISO } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Event } from "@/lib/types";
import { events as initialEvents } from "@/lib/data";

export default function EventsPage() {
  const [items, setItems] = useState<Event[]>(initialEvents);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<Event>>({});

  function startEdit(event: Event) {
    setEditingId(event.id);
    setDraft(event);
  }

  function updateDraft<K extends keyof Event>(field: K, value: Event[K]) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function saveEdit() {
    if (!editingId) return;
    setItems((current) =>
      current.map((item) =>
        item.id === editingId ? { ...item, ...draft } : item,
      ),
    );
    setEditingId(null);
    setDraft({});
  }

  function deleteEvent(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setDraft({});
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">
            Події
          </p>
          <h1 className="text-3xl font-semibold">Список гулянок</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Створюй, редагуй та видаляй зустрічі. Кожна подія — окрема історія
            для вашої компанії.
          </p>
        </div>
        <Button asChild>
          <Link href="/events/create">Нова подія</Link>
        </Button>
      </div>

      <div className="grid gap-6">
        {items.map((event) => {
          const isEditing = editingId === event.id;

          return (
            <Card
              key={event.id}
              className="overflow-hidden border-white/10 bg-slate-900/80 hover:border-primary/70 hover:shadow-lg"
            >
              <div className="p-5 sm:p-6">
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="grid gap-2 text-sm text-slate-200">
                        Назва
                        <input
                          value={draft.title ?? ""}
                          onChange={(event) =>
                            updateDraft("title", event.target.value)
                          }
                          className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                      </label>
                      <label className="grid gap-2 text-sm text-slate-200">
                        Дата
                        <input
                          type="date"
                          value={draft.date ?? ""}
                          onChange={(event) =>
                            updateDraft("date", event.target.value)
                          }
                          className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                      </label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="grid gap-2 text-sm text-slate-200">
                        Час
                        <input
                          type="time"
                          value={draft.time ?? ""}
                          onChange={(event) =>
                            updateDraft("time", event.target.value)
                          }
                          className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                      </label>
                      <label className="grid gap-2 text-sm text-slate-200">
                        Місце
                        <input
                          value={draft.place ?? ""}
                          onChange={(event) =>
                            updateDraft("place", event.target.value)
                          }
                          className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                      </label>
                    </div>

                    <label className="grid gap-2 text-sm text-slate-200">
                      Опис
                      <textarea
                        value={draft.description ?? ""}
                        onChange={(event) =>
                          updateDraft("description", event.target.value)
                        }
                        className="min-h-[120px] w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </label>

                    <div className="flex flex-wrap gap-3">
                      <Button size="sm" onClick={saveEdit}>
                        Зберегти зміни
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingId(null)}
                      >
                        Скасувати
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr] sm:items-start">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-2xl font-semibold text-white">
                          {event.title}
                        </p>
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                          {
                            event.attendees.filter((a) => a.status === "yes")
                              .length
                          }{" "}
                          будуть
                        </span>
                      </div>
                      <p className="text-sm text-slate-400">
                        {format(parseISO(event.date), "dd.MM.yyyy")} ·{" "}
                        {event.time}
                      </p>
                      <p className="text-sm text-slate-400">{event.place}</p>
                      <p className="text-sm leading-6 text-slate-200">
                        {event.description}
                      </p>
                      <p className="text-sm text-slate-500">
                        Створив: {event.createdBy}
                      </p>
                    </div>

                    <div className="grid gap-3 text-right sm:text-left">
                      <Link
                        href={`/events/${event.id}`}
                        className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-primary/70 hover:bg-primary/10"
                      >
                        Деталі
                      </Link>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startEdit(event)}
                        >
                          Редагувати
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => deleteEvent(event.id)}
                        >
                          Видалити
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
