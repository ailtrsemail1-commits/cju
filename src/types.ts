export interface Club {
  id: string;
  name: string;
  category: "Academic" | "Cultural" | "Volunteer" | "Sports" | "Arts" | "Religion";
  koreanCategory: string;
  description: string;
  details: string;
  leader: string;
  room: string;
  memberCount: number;
  featured: boolean;
  image: string;
}

export interface LibraryRoom {
  id: string;
  name: string;
  totalSeats: number;
  occupiedSeats: number;
  floor: string;
}

export interface UniversityEvent {
  id: string;
  title: string;
  koreanTitle: string;
  description: string;
  date: string; // e.g. "2026-05-15"
  day: string; // "15"
  month: string; // "MAY" or "JUN" etc
  category: "Festival" | "Career" | "Academic" | "Cultural" | "Housing";
  location: string;
  time: string;
  featured: boolean;
}

export interface DormRoomType {
  id: string;
  name: string;
  capacity: number;
  costSemester: number; // in KRW
  available: boolean;
  description: string;
}

export interface LaundryMachine {
  id: string;
  type: 'Washer' | 'Dryer';
  status: 'Available' | 'In Use' | 'Out of Order';
  timeLeft: number; // in minutes
}
