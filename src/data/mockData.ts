export type StoryCategory =
  | "Adventure"
  | "Nostalgia"
  | "Romance"
  | "Growth"
  | "Wonder"
  | "Serenity";

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  favoriteCategory: StoryCategory;
  followers: number;
  following: number;
}

export interface Comment {
  id: string;
  userId: string;
  text: string;
  timestamp: string;
}

export interface Moment {
  id: string;
  userId: string;
  title: string;
  story: string;
  location: string;
  date?: string;
  category: StoryCategory;
  likes: number;
  liked: boolean;
  comments: Comment[];
  timestamp: string;
  gradient: string;
}

export const categoryStyles: Record<
  StoryCategory,
  { color: string; icon: string; gradient: string }
> = {
  Adventure: { color: "#f97316", icon: "🧭", gradient: "warm" },
  Nostalgia: { color: "#60a5fa", icon: "📷", gradient: "cool" },
  Romance: { color: "#f472b6", icon: "💫", gradient: "sunset" },
  Growth: { color: "#22c55e", icon: "🌱", gradient: "nature" },
  Wonder: { color: "#a78bfa", icon: "✨", gradient: "story" },
  Serenity: { color: "#14b8a6", icon: "🌊", gradient: "night" },
};

export const allCategories: StoryCategory[] = [
  "Adventure",
  "Nostalgia",
  "Romance",
  "Growth",
  "Wonder",
  "Serenity",
];


// ✅ FIX: add real users (VERY IMPORTANT)
export const users: User[] = [
  {
    id: "u1",
    username: "rana123",
    displayName: "Rana",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Rana",
    bio: "Explorer of stories 🌍",
    favoriteCategory: "Adventure",
    followers: 120,
    following: 80,
  },
  {
    id: "u2",
    username: "mira_echoes",
    displayName: "Mira Echoes",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Mira",
    bio: "Memories collector ✨",
    favoriteCategory: "Nostalgia",
    followers: 3120,
    following: 198,
  },
  {
    id: "u3",
    username: "kai_horizon",
    displayName: "Kai Horizon",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Kai",
    bio: "Stories everywhere 🛤️",
    favoriteCategory: "Adventure",
    followers: 4890,
    following: 421,
  },
  {
    id: "u4",
    username: "ivy_bloom",
    displayName: "Ivy Bloom",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Ivy",
    bio: "Growing 🌱",
    favoriteCategory: "Growth",
    followers: 1050,
    following: 156,
  },
];


// ✅ FIX: currentUser should NOT be null
export const currentUser: User = users[0];


// keep empty if backend used
export const moments: Moment[] = [];


export const trendingLocations = [
  { name: "Kyoto, Japan", count: 234 },
  { name: "Lisbon, Portugal", count: 189 },
  { name: "Prague, Czech Republic", count: 156 },
  { name: "Dubrovnik, Croatia", count: 134 },
  { name: "Marrakech, Morocco", count: 121 },
  { name: "Barcelona, Spain", count: 98 },
];

export function getUserById(id: string | number): User | undefined {
  return users.find((u) => u.id === String(id));
}

export function getMomentsByUserId(id: string | number): Moment[] {
  return moments.filter((m) => m.userId === String(id));
}

export function getUserByUsername(username: string): User | undefined {
  return users.find((u) => u.username === username);
}