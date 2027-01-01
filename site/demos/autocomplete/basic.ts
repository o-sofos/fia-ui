import { $, Mut, div, p } from "@fia/core";
import { Autocomplete } from "@fia/ui";

const CITIES = ["Athens", "Berlin", "Évora", "Helsinki", "Lisbon", "Ljubljana", "Madrid", "Oslo", "Paris", "Porto", "Prague", "Vienna"];

export default function Basic() {
  const city = $(Mut<string | undefined>(undefined));
  return div({ class: "stack" }, () => {
    Autocomplete({ label: "City", value: city, options: CITIES.map((name) => ({ value: name, label: name })) });
    p($(() => `You chose: ${city.value ?? "nothing yet"}`));
  });
}
