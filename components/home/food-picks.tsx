import { RevealItem, RevealList } from "@/components/motion/reveal"
import { AddDish } from "@/components/menu/add-dish"
import { DishPhoto } from "@/components/menu/dish-photo"
import { formatNaira } from "@/lib/format"
import type { MenuItem } from "@/lib/types"

export function FoodPicks({ dishes }: { dishes: MenuItem[] }) {
  return (
    <RevealList className="mt-5 grid gap-3 md:grid-cols-3 md:gap-4">
      {dishes.map((dish) => (
        <RevealItem key={dish.id} className="panel flex h-full gap-3 rounded-[1.5rem] p-3 md:flex-col">
          <DishPhoto id={dish.id} sizes="(min-width: 768px) 30vw, 116px" className="w-[7.25rem] shrink-0 self-start rounded-[1.1rem] md:w-full" />
          <div className="flex min-w-0 flex-1 flex-col">
            <h3 className="font-display text-xl leading-tight md:mt-1 md:text-2xl">{dish.name}</h3>
            <p className="mt-0.5 text-sm text-muted">
              {dish.portion}
              {dish.spice ? ` · ${dish.spice}` : ""}
            </p>
            <p className="mt-2 font-display text-2xl leading-none md:text-3xl">{formatNaira(dish.price)}</p>
            <div className="mt-auto flex pt-3">
              <AddDish id={dish.id} name={dish.name} wide />
            </div>
          </div>
        </RevealItem>
      ))}
    </RevealList>
  )
}
