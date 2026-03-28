export const storageKeys = {
  questionnaire: "club-star-map.questionnaire",
  recommendations: "club-star-map.recommendations",
  applications: "club-star-map.applications",
  communityDrafts: "club-star-map.community-drafts"
};

export function getStorageItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const item = window.localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function setStorageItem<T>(key: string, value: T) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}
