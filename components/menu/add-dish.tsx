"use client"

import { AnimatePresence, motion } from "motion/react"
import { QtyControl, useCart } from "@/components/cart/cart"
import { Button } from "@/components/ui/button"

export function AddDish({ id, name, wide = false }: { id: string; name: string; wide?: boolean }) {
  const { lines, add, setQty } = useCart()
  const qty = lines.find((line) => line.item.id === id)?.qty ?? 0

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={qty > 0 ? "qty" : "add"}
        className={wide ? "w-full" : undefined}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.85 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        {qty > 0 ? (
          <QtyControl qty={qty} label={name} onChange={(next) => setQty(id, next)} />
        ) : (
          <Button type="button" className={wide ? "min-h-12 w-full" : "min-h-11 px-4"} aria-label={`Add ${name}`} onClick={() => add(id)}>
            Add
          </Button>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
