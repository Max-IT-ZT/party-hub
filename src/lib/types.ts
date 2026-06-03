export type AttendanceStatus = "yes" | "no" | "maybe";

export interface Friend {
  id: string;
  name: string;
  role: string;
}

export interface Attendance {
  friendId: string;
  status: AttendanceStatus;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  place: string;
  description: string;
  createdBy: string;
  attendees: Attendance[];
}

export type ShoppingUnit = "шт" | "кг" | "пак";

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: string;
  unit: ShoppingUnit;
  assignedTo: string | null;
  price: number;
  bought: boolean;
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
}

export interface GalleryItem {
  id: string;
  title: string;
  type: "photo" | "video";
  url: string;
}
