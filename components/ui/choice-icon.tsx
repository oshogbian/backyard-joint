const paths = {
  sun: "M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8",
  calendar: "M4 6.5h16v13H4zM4 10.5h16M8 3.5v4M16 3.5v4M8 14h2M14 14h2M8 17h2",
  clock: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5V12l3 2",
  bolt: "M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z",
  hourglass: "M6.5 3h11M6.5 21h11M7.5 3c0 5 4.5 6 4.5 9s-4.5 4-4.5 9M16.5 3c0 5-4.5 6-4.5 9s4.5 4 4.5 9",
  moon: "M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z",
  plus: "M12 5v14M5 12h14",
  person: "M12 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM5 20.5c.8-3.8 3.6-6 7-6s6.2 2.2 7 6",
  people: "M9 4.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM3 19.5c.6-3.3 3-5.2 6-5.2s5.4 1.9 6 5.2M16 5a3 3 0 0 1 0 6M17.5 14.6c2 .6 3.2 2.3 3.5 4.9",
  bowl: "M3 11h18a9 9 0 0 1-18 0ZM9 3.5c-1 1.2 1 2.3 0 3.5M13 3.5c-1 1.2 1 2.3 0 3.5M17 3.5c-1 1.2 1 2.3 0 3.5",
  none: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM6 6l12 12",
  check: "M4.5 12.5 9.5 17.5 19.5 6.5",
  book: "M4 5.5c2.7-1.2 5.3-1.2 8 0v14c-2.7-1.2-5.3-1.2-8 0zM12 5.5c2.7-1.2 5.3-1.2 8 0v14c-2.7-1.2-5.3-1.2-8 0z",
} as const

export type ChoiceIconName = keyof typeof paths

export function ChoiceIcon({ name, className }: { name: ChoiceIconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  )
}
