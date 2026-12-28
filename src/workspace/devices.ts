import { MonitorIcon, SmartphoneIcon, TabletIcon } from "lucide-react";

const devices = [
  { key: "desktop", label: "Desktop", icon: MonitorIcon, width: 1280, height: 800 },
  { key: "tablet", label: "Tablet", icon: TabletIcon, width: 768, height: 1024 },
  { key: "mobile", label: "Mobile", icon: SmartphoneIcon, width: 390, height: 844 },
] as const;

export { devices };
