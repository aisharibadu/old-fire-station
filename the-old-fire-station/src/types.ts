export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: "bakery" | "breakfast_lunch" | "evening_preview";
  tags: string[];
  isWarm?: boolean;
}

export interface BeerItem {
  id: string;
  name: string;
  style: string;
  abv: number;
  price: string; // e.g. "£4.50 pt / £2.30 ½"
  description: string;
  tagline: string;
  colorHex: string; // for badge color representation
}

export interface DogVisitor {
  id: string;
  name: string;
  breed: string;
  imageEmoji: string;
  caption: string;
  ownerName: string;
  dateVisited: string;
}

export interface SustainablePractice {
  id: string;
  category: "materials" | "sourcing" | "community" | "waste";
  title: string;
  description: string;
  metric?: string;
  impactLabel: string;
}
