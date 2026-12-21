import { AddDish } from "@/components/menu/add-dish"
import { DishPhoto } from "@/components/menu/dish-photo"
import { formatNaira } from "@/lib/format"
import type { MenuItem } from "@/lib/types"

export function FoodPicks({ dishes }: { dishes: MenuItem[] }) {
  return (
    <ul className="mt-5 grid gap-3 md:grid-cols-3">
      {dishes.map((dish) => (
        <li key={dish.id} className="panel flex h-full flex-col rounded-[1.5rem] p-3">
          <DishPhoto id={dish.id} sizes="(min-width: 768px) 30vw, 100vw" className="rounded-[1.15rem]" />
          <h3 className="mt-3 font-display text-2xl leading-tight">{dish.name}</h3>
          <p className="mt-1 text-sm text-muted">
            {dish.portion}
            {dish.spice ? ` · ${dish.spice}` : ""}
          </p>
          <p className="mt-3 font-display text-3xl leading-none">{formatNaira(dish.price)}</p>
          <div className="mt-auto flex pt-4">
            <AddDish id={dish.id} name={dish.name} wide />
          </div>
        </li>
      ))}
    </ul>
  )
}
