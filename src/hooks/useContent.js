import { useSyncExternalStore } from "react";
import { getSnapshot, sectionName, subscribe } from "../lib/store";

export function useContent() {
  return useSyncExternalStore(subscribe, getSnapshot);
}

export function useCollection(path) {
  const data = useContent();
  return data[sectionName(path)];
}
