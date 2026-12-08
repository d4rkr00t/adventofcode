import { solution } from "../utils/solution.ts";

solution(
  `Seed: abcde
Password start: 60
Password length: 8`,
  await Deno.readTextFile("./2026/8.txt"),
  (data) => {
    data = data.trim().split("\n");
    let seed = data[0].split(": ")[1];
    let start = +data[1].split(": ")[1];
    let len = +data[2].split(": ")[1];

    let step = 0;
    while (seed.length < start + len) {
      let substr = seed
        .substring(step, step + step + 1)
        .split("")
        .toReversed()
        .join("");
      seed += substr;
      step++;
    }

    return seed.substring(start - 1, start + len - 1);
  },
  true,
);
