"use client"

import { QtyControl, useCart } from "@/components/cart/cart"
import { Button } from "@/components/ui/button"

export function AddDish({ id, name, wide = false }: { id: string; name: string; wide?: boolean }) {
  const { lines, add, setQty } = useCart()
  const qty = lines.find((line) => line.item.id === id)?.qty ?? 0

  if (qty > 0) {
    return <QtyControl qty={qty} label={name} onChange={(next) => setQty(id, next)} />
  }

  return (
    <Button type="button" className={wide ? "min-h-12 w-full" : "min-h-11 px-4"} aria-label={`Add ${name}`} onClick={() => add(id)}>
      Add
    </Button>
  )
}
