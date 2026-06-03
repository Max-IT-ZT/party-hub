import type { Event, Friend, Poll, GalleryItem, ShoppingItem } from "./types";

export const friends: Friend[] = [
  { id: "max", name: "Макс", role: "Організатор" },
  { id: "andriy", name: "Андрій", role: "Друг" },
  { id: "vilno", name: "Вітька", role: "Друг" },
  { id: "svitlana", name: "Світлана", role: "Друг" },
  { id: "olena", name: "Олена", role: "Друг" },
];

export const currentUser = friends[0];

export const events: Event[] = [
  {
    id: "1",
    title: "Шашлики на кар'єрі",
    date: "2026-06-15",
    time: "14:00",
    place: "Кар'єр біля річки",
    description: "Зустрінемось біля парковки, візьми напої та гарний настрій.",
    createdBy: "Макс",
    attendees: [
      { friendId: "max", status: "yes" },
      { friendId: "andriy", status: "yes" },
      { friendId: "vilno", status: "maybe" },
      { friendId: "svitlana", status: "no" },
      { friendId: "olena", status: "yes" },
    ],
  },
  {
    id: "2",
    title: "Літо на дачі",
    date: "2026-06-22",
    time: "12:00",
    place: "Дача на південь від міста",
    description: "Барбекю, ігри на свіжому повітрі і музика.",
    createdBy: "Андрій",
    attendees: [
      { friendId: "max", status: "yes" },
      { friendId: "andriy", status: "yes" },
      { friendId: "vilno", status: "yes" },
      { friendId: "svitlana", status: "maybe" },
      { friendId: "olena", status: "no" },
    ],
  },
];

export function getEventById(id: string) {
  return events.find((event) => event.id === id);
}

export const shoppingItems: ShoppingItem[] = [
  {
    id: "s1",
    name: "М'ясо",
    quantity: "5",
    unit: "кг",
    assignedTo: "Макс",
    price: 1200,
    bought: false,
  },
  {
    id: "s2",
    name: "Кола",
    quantity: "4",
    unit: "шт",
    assignedTo: "Андрій",
    price: 560,
    bought: false,
  },
  {
    id: "s3",
    name: "Вугілля",
    quantity: "2",
    unit: "пак",
    assignedTo: null,
    price: 300,
    bought: false,
  },
  {
    id: "s4",
    name: "Салати",
    quantity: "3",
    unit: "шт",
    assignedTo: null,
    price: 420,
    bought: false,
  },
];

export const polls: Poll[] = [
  {
    id: "p1",
    question: "Де збираємося наступного разу?",
    options: [
      { id: "o1", label: "У Сергія", votes: 3 },
      { id: "o2", label: "Біля озера", votes: 5 },
      { id: "o3", label: "Альтанка", votes: 2 },
    ],
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Пікнік біля річки",
    type: "photo",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "g2",
    title: "Вечірній шашлик",
    type: "photo",
    url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
  },
];
