import type { Amenity } from "@/lib/types"

export const amenityLabel: Record<Amenity, string> = {
  ac: "Air conditioning",
  wifi: "Wi-Fi",
  ensuite: "Ensuite bathroom",
  inverter: "Power backup",
  veranda: "Private veranda",
  breakfast: "Breakfast",
  workspace: "Workspace",
  firepit: "Firepit access",
  lounge: "Lounge seating",
  blackout: "Blackout curtains",
  net: "Mosquito net",
  kettle: "Kettle",
}

export function AmenityIcon({ name, className = "h-5 w-5" }: { name: Amenity; className?: string }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  }

  switch (name) {
    case "ac":
      return (
        <svg {...common}>
          <path d="M4 8h16v6H4z" />
          <path d="M7 18c.4-1.2 1.2-2 2.2-2M12 18c.4-1.2 1.2-2 2.2-2M17 18c.2-.8.6-1.4 1.2-1.8" />
        </svg>
      )
    case "wifi":
      return (
        <svg {...common}>
          <path d="M5 10a10 10 0 0 1 14 0" />
          <path d="M8 13a6 6 0 0 1 8 0" />
          <path d="M12 17h.01" />
        </svg>
      )
    case "ensuite":
      return (
        <svg {...common}>
          <path d="M6 20V9a3 3 0 0 1 6 0" />
          <path d="M6 12h8a4 4 0 0 1 4 4v4" />
          <path d="M9 9V6" />
        </svg>
      )
    case "inverter":
      return (
        <svg {...common}>
          <path d="M13 3 6 13h6l-1 8 7-10h-6l1-8z" />
        </svg>
      )
    case "veranda":
      return (
        <svg {...common}>
          <path d="M4 20V9l8-5 8 5v11" />
          <path d="M9 20v-6h6v6" />
        </svg>
      )
    case "breakfast":
      return (
        <svg {...common}>
          <path d="M5 9h8v5a4 4 0 0 1-8 0V9z" />
          <path d="M16 9c1.5 0 3 1.4 3 4s-1.5 4-3 4" />
          <path d="M6 20h10" />
        </svg>
      )
    case "workspace":
      return (
        <svg {...common}>
          <path d="M4 16h16" />
          <path d="M7 16V8h10v8" />
          <path d="M10 20h4" />
        </svg>
      )
    case "firepit":
      return (
        <svg {...common}>
          <path d="M12 3c2 3-1 4 0 7 2-1 4 1 4 4a4 4 0 1 1-8 0c0-2 1-3 2-5 0 2 2 2 2-1z" />
        </svg>
      )
    case "lounge":
      return (
        <svg {...common}>
          <path d="M5 12V8a2 2 0 0 1 2-2h2v6" />
          <path d="M15 6h2a2 2 0 0 1 2 2v4" />
          <path d="M4 12h16v4H4z" />
          <path d="M7 16v3M17 16v3" />
        </svg>
      )
    case "blackout":
      return (
        <svg {...common}>
          <path d="M16 4a7 7 0 1 0 4 12 8 8 0 1 1-4-12z" />
        </svg>
      )
    case "net":
      return (
        <svg {...common}>
          <path d="M4 5h16v14H4z" />
          <path d="M4 9h16M4 13h16M4 17h16M9 5v14M15 5v14" />
        </svg>
      )
    case "kettle":
      return (
        <svg {...common}>
          <path d="M7 9h8a4 4 0 0 1 0 8H8a3 3 0 0 1-3-3v-2a3 3 0 0 1 2-3z" />
          <path d="M15 11h2a2 2 0 0 1 0 4h-2" />
          <path d="M8 20h8" />
        </svg>
      )
  }
}
