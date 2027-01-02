import { $, div, p } from "@fia/core";
import { CheckboxGroup } from "@fia/ui";

type Topping = "cheese" | "olives" | "mushrooms";

export default function Basic() {
  const pizza = $({ toppings: ["cheese"] as Topping[] }, "toppings");
  return div({ class: "stack" }, () => {
    CheckboxGroup({
      label: "Toppings",
      value: () => pizza.toppings,
      onchange: (toppings) => (pizza.toppings = toppings),
      options: [
        { value: "cheese", label: "Cheese" },
        { value: "olives", label: "Olives" },
        { value: "mushrooms", label: "Mushrooms (sold out)", disabled: true },
      ],
    });
    p({ role: "status", textContent: $(() => `€${(9 + pizza.toppings.length * 1.5).toFixed(2)}`) });
  });
}
