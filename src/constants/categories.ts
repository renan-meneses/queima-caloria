import { FireIcon, CakeIcon, BoltIcon, HeartIcon } from "@heroicons/react/24/solid";

export type CategoryType = "food" | "exercise";

export interface Category {
  id: number;
  name: string;
  icon: any;
  color: string;
  type: CategoryType;
}

export const CATEGORIES: Record<number, Category> = {
  1: {
    id: 1,
    name: "Comida",
    icon: CakeIcon,
    color: "bg-red-500",
    type: "food",
  },
  2: {
    id: 2,
    name: "Exercicios",
    icon: BoltIcon,
    color: "bg-green-500",
    type: "exercise",
  },
  3: {
    id: 3,
    name: "Cardio",
    icon: FireIcon,
    color: "bg-blue-500",
    type: "exercise",
  },
  4: {
    id: 4,
    name: "Saude",
    icon: HeartIcon,
    color: "bg-purple-500",
    type: "exercise",
  },
};