"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { friends } from "@/lib/data";
import type { Event, AttendanceStatus } from "@/lib/types";

interface EventAttendanceProps {
  event: Event;
}

export default function EventAttendance({ event }: EventAttendanceProps) {
  const [statuses, setStatuses] = useState<Record<string, AttendanceStatus>>(
    Object.fromEntries(
      event.attendees.map((attendee) => [attendee.friendId, attendee.status]),
    ),
  );

  const counts = useMemo(
    () => ({
      yes: Object.values(statuses).filter((value) => value === "yes").length,
      no: Object.values(statuses).filter((value) => value === "no").length,
      maybe: Object.values(statuses).filter((value) => value === "maybe")
        .length,
    }),
    [statuses],
  );

  function updateStatus(friendId: string, status: AttendanceStatus) {
    setStatuses((current) => ({ ...current, [friendId]: status }));
  }

  return (
    <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-sm shadow-black/20">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl bg-slate-950/80 p-4 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Будуть
          </p>
          <p className="mt-2 text-3xl font-semibold">{counts.yes}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-4 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Не будуть
          </p>
          <p className="mt-2 text-3xl font-semibold">{counts.no}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-4 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Ще не знають
          </p>
          <p className="mt-2 text-3xl font-semibold">{counts.maybe}</p>
        </div>
      </div>

      <div className="space-y-4">
        {friends.map((friend) => (
          <div
            key={friend.id}
            className="grid gap-3 rounded-3xl border border-white/10 bg-slate-950/80 p-4 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div>
              <p className="font-medium">{friend.name}</p>
              <p className="text-sm text-muted-foreground">{friend.role}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={statuses[friend.id] === "yes" ? "default" : "outline"}
                size="sm"
                onClick={() => updateStatus(friend.id, "yes")}
              >
                Буду
              </Button>
              <Button
                variant={
                  statuses[friend.id] === "no" ? "destructive" : "outline"
                }
                size="sm"
                onClick={() => updateStatus(friend.id, "no")}
              >
                Не буду
              </Button>
              <Button
                variant={
                  statuses[friend.id] === "maybe" ? "secondary" : "outline"
                }
                size="sm"
                onClick={() => updateStatus(friend.id, "maybe")}
              >
                Ще не знаю
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
