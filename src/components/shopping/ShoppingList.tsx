"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  shoppingItems as initialItems,
  friends,
  currentUser,
} from "@/lib/data";
import type { ShoppingItem, ShoppingUnit } from "@/lib/types";

type ShoppingDraft = {
  name: string;
  quantity: string;
  unit: ShoppingUnit;
  assignedTo: string | null;
  price: number;
  bought: boolean;
};

const units: ShoppingUnit[] = ["шт", "кг", "пак"];

const emptyDraft: ShoppingDraft = {
  name: "",
  quantity: "",
  unit: "шт",
  assignedTo: null,
  price: 0,
  bought: false,
};

export default function ShoppingList() {
  const [items, setItems] = useState<ShoppingItem[]>(initialItems);
  const [draft, setDraft] = useState<ShoppingDraft>({ ...emptyDraft });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<ShoppingDraft>({ ...emptyDraft });

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price, 0),
    [items],
  );

  const boughtTotal = useMemo(
    () =>
      items
        .filter((item) => item.bought)
        .reduce((sum, item) => sum + item.price, 0),
    [items],
  );

  const remainingTotal = total - boughtTotal;

  const yourItemCount = useMemo(
    () => items.filter((item) => item.assignedTo === currentUser.name).length,
    [items],
  );

  function updateDraft<K extends keyof typeof draft>(
    field: K,
    value: (typeof draft)[K],
  ) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function updateEditDraft<K extends keyof typeof editDraft>(
    field: K,
    value: (typeof editDraft)[K],
  ) {
    setEditDraft((current) => ({ ...current, [field]: value }));
  }

  function addItem(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.name.trim() || !draft.quantity.trim()) return;

    setItems((current) => [
      {
        id: `s-${Date.now()}`,
        ...draft,
      },
      ...current,
    ]);

    setDraft({ ...emptyDraft });
  }

  function deleteItem(itemId: string) {
    setItems((current) => current.filter((item) => item.id !== itemId));
    if (editingId === itemId) {
      setEditingId(null);
    }
  }

  function assignToMe(itemId: string) {
    setItems((current) =>
      current.map((item) =>
        item.id === itemId ? { ...item, assignedTo: currentUser.name } : item,
      ),
    );
  }

  function toggleBought(itemId: string) {
    setItems((current) => {
      const itemToToggle = current.find((item) => item.id === itemId);
      const updated = current.map((item) =>
        item.id === itemId ? { ...item, bought: !item.bought } : item,
      );

      if (itemToToggle && !itemToToggle.bought && itemToToggle.price === 0) {
        setEditingId(itemId);
        setEditDraft({ ...itemToToggle, bought: true });
      }

      return updated;
    });
  }

  function startEdit(item: ShoppingItem) {
    setEditingId(item.id);
    setEditDraft({ ...item });
  }

  function saveEdit() {
    if (!editingId) return;
    setItems((current) =>
      current.map((item) =>
        item.id === editingId ? { ...item, ...editDraft } : item,
      ),
    );
    setEditingId(null);
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
              Список закупівель
            </p>
            <h1 className="text-3xl font-semibold text-white">
              Плануйте покупки швидко
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              Додавайте товари, назначайте відповідальних, відмічайте куплене та
              вводьте скільки витратили.
            </p>
          </div>
          <div className="grid gap-3 rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-200">
            <div className="flex items-center justify-between gap-2">
              <span>Загальна сума</span>
              <strong>{total} грн</strong>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Куплено</span>
              <strong>{boughtTotal} грн</strong>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>В очікуванні</span>
              <strong>{remainingTotal} грн</strong>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Твій список</span>
              <strong>{yourItemCount} позицій</strong>
            </div>
          </div>
        </div>

        <form
          onSubmit={addItem}
          className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-4 sm:p-5"
        >
          <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
            <label className="grid gap-2 text-sm text-slate-200">
              Товар
              <input
                value={draft.name}
                onChange={(event) => updateDraft("name", event.target.value)}
                placeholder="Наприклад: Пиво"
                className="rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
              <label className="grid gap-2 text-sm text-slate-200">
                Кількість
                <input
                  value={draft.quantity}
                  onChange={(event) =>
                    updateDraft("quantity", event.target.value)
                  }
                  placeholder="4"
                  className="rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-200">
                Одиниця
                <select
                  value={draft.unit}
                  onChange={(event) =>
                    updateDraft("unit", event.target.value as ShoppingUnit)
                  }
                  className="rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  {units.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="grid gap-4">
            <label className="grid gap-2 text-sm text-slate-200">
              Хто купить
              <select
                value={draft.assignedTo ?? ""}
                onChange={(event) =>
                  updateDraft("assignedTo", event.target.value || null)
                }
                className="rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="">Не призначено</option>
                {friends.map((friend) => (
                  <option key={friend.id} value={friend.name}>
                    {friend.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-400">
              Вартість можна буде додати пізніше, коли товар буде куплений.
            </p>
            <Button type="submit">Додати товар</Button>
          </div>
        </form>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const isEditing = editingId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-4 shadow-lg shadow-black/10 sm:p-5"
            >
              <div className="grid gap-4 sm:grid-cols-[1.5fr_auto] sm:items-start">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xl font-semibold text-white">
                      {item.name}
                    </p>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ${
                        item.bought
                          ? "bg-emerald-100 text-emerald-900"
                          : "bg-orange-100 text-orange-900"
                      }`}
                    >
                      {item.bought ? "Куплено" : "У плані"}
                    </span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <p className="text-sm text-slate-400">
                      {item.quantity} {item.unit}
                    </p>
                    <p className="text-sm text-slate-400">
                      {item.price > 0
                        ? `${item.price} грн`
                        : item.bought
                          ? "Ціна не вказана"
                          : "Ціна після покупки"}
                    </p>
                  </div>
                  <p className="text-sm text-slate-400">
                    Хто купить: {item.assignedTo ?? "Не призначено"}
                  </p>
                </div>

                <div className="grid gap-2 text-right sm:text-left">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <Button
                      variant={
                        item.assignedTo === currentUser.name
                          ? "secondary"
                          : "outline"
                      }
                      size="sm"
                      onClick={() => assignToMe(item.id)}
                    >
                      {item.assignedTo === currentUser.name
                        ? "Твоє"
                        : "Взяти на себе"}
                    </Button>
                    <Button
                      variant={item.bought ? "destructive" : "default"}
                      size="sm"
                      onClick={() => toggleBought(item.id)}
                    >
                      {item.bought ? "Скасувати" : "Позначити куплено"}
                    </Button>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => startEdit(item)}
                    >
                      Редагувати
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteItem(item.id)}
                    >
                      Видалити
                    </Button>
                  </div>
                </div>
              </div>

              {isEditing ? (
                <div className="mt-4 grid gap-4 rounded-3xl border border-primary/20 bg-slate-950/80 p-4">
                  <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
                    <label className="grid gap-2 text-sm text-slate-200">
                      Товар
                      <input
                        value={editDraft.name}
                        onChange={(event) =>
                          updateEditDraft("name", event.target.value)
                        }
                        className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </label>
                    <label className="grid gap-2 text-sm text-slate-200">
                      Ціна, грн
                      <input
                        type="number"
                        min="0"
                        value={editDraft.price}
                        onChange={(event) =>
                          updateEditDraft("price", Number(event.target.value))
                        }
                        className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
                    <label className="grid gap-2 text-sm text-slate-200">
                      Кількість
                      <input
                        value={editDraft.quantity}
                        onChange={(event) =>
                          updateEditDraft("quantity", event.target.value)
                        }
                        className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </label>
                    <label className="grid gap-2 text-sm text-slate-200">
                      Одиниця
                      <select
                        value={editDraft.unit}
                        onChange={(event) =>
                          updateEditDraft(
                            "unit",
                            event.target.value as ShoppingUnit,
                          )
                        }
                        className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      >
                        {units.map((unit) => (
                          <option key={unit} value={unit}>
                            {unit}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="grid gap-2 text-sm text-slate-200">
                    Хто купить
                    <select
                      value={editDraft.assignedTo ?? ""}
                      onChange={(event) =>
                        updateEditDraft(
                          "assignedTo",
                          event.target.value || null,
                        )
                      }
                      className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="">Не призначено</option>
                      {friends.map((friend) => (
                        <option key={friend.id} value={friend.name}>
                          {friend.name}
                        </option>
                      ))}
                    </select>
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
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
