import type { LucideIcon } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

type AllIcons = {
  status: "idle" | "loading" | "ready" | "failed";
  // By the name Lucide gives it, like `MapPin`.
  icons: Record<string, LucideIcon>;
};

let state: AllIcons = { status: "idle", icons: {} };
const listeners = new Set<() => void>();

const setState = (next: AllIcons) => {
  state = next;
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const loadAllIcons = async () => {
  if (state.status === "loading" || state.status === "ready") return;
  setState({ status: "loading", icons: {} });
  try {
    const { icons } = await import("./all-icons.ts");
    setState({ status: "ready", icons });
  } catch {
    setState({ status: "failed", icons: {} });
  }
};

// Every Lucide icon, loaded once and only when something needs one.
const useAllIcons = (isNeeded: boolean) => {
  const all = useSyncExternalStore(subscribe, () => state);
  useEffect(() => {
    if (isNeeded) void loadAllIcons();
  }, [isNeeded]);
  return all;
};

export { loadAllIcons, useAllIcons };
