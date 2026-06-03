"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { currentUser } from "@/lib/data";

export default function CreateEventForm() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [description, setDescription] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(true);
    setTitle("");
    setDate("");
    setTime("");
    setPlace("");
    setDescription("");
  }

  return (
    <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-sm shadow-black/20">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
          Нова подія
        </p>
        <h1 className="text-2xl font-semibold text-white">Створити подію</h1>
        <p className="text-sm text-slate-400">
          Заповни короткий опис і поділися датою з друзями.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <label className="grid gap-2 text-sm text-foreground">
          Назва події
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Шашлики на кар'єрі"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            required
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-foreground">
            Дата
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
          </label>

          <label className="grid gap-2 text-sm text-foreground">
            Час
            <input
              type="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm text-foreground">
          Місце
          <input
            value={place}
            onChange={(event) => setPlace(event.target.value)}
            placeholder="Кар'єр біля річки"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            required
          />
        </label>

        <label className="grid gap-2 text-sm text-foreground">
          Опис
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Короткий опис для друзів"
            className="min-h-30 w-full rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            required
          />
        </label>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Подію створить:{" "}
            <span className="font-medium text-foreground">
              {currentUser.name}
            </span>
          </p>
          <Button type="submit">Зберегти подію</Button>
        </div>
      </form>

      {success ? (
        <div className="rounded-2xl border border-green-300 bg-green-50 p-4 text-sm text-green-900">
          Нова подія створена локально. Тут можна підключити збереження до
          Supabase.
        </div>
      ) : null}
    </div>
  );
}
