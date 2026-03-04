import { CATEGORIES } from "../constants/categories";

export const getCategory = (category: number) => {
  return CATEGORIES[category];
};

export const getCategoryColor = (category: number) => {
  return CATEGORIES[category]?.color ?? "bg-gray-400";
};

export const getCategoryName = (category: number) => {
  return CATEGORIES[category]?.name ?? "Unknown";
};

export const getCategoryIcon = (category: number) => {
  return CATEGORIES[category]?.icon;
};