import { $, Each, Mut, div, p, svg, svgCircle } from "@fia/core";
import { List, ListItem, Menu } from "@fia/ui";

const Dots = () => {
  svg({ ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", fill: "currentColor" }, () => {
    for (const cy of [5, 12, 19]) svgCircle({ cx: 12, cy, r: 2 });
  });
};

export default function Actions() {
  const state = $({ songs: ["Gota d'água", "La Javanaise", "Dindi"] }, "songs");
  const playing = $(Mut(""));
  return div({ class: "stack" }, () => {
    List({ label: "Songs", dividers: true }, () => {
      Each(() => state.songs, (song) => {
        ListItem({
          label: song,
          onclick: () => (playing.value = song),
          end: () => {
            Menu({
              label: `More about ${song}`,
              icon: Dots,
              items: [{ label: `Move ${song} to the top`, onclick: () => (state.songs = [song, ...state.songs.filter((other) => other !== song)]) }],
            });
          },
        });
      });
    });
    p({ role: "status", textContent: $(() => (playing.value === "" ? "" : `Playing ${playing.value}`)) });
  });
}
