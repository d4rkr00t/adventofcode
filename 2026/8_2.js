import { solution } from "../utils/solution.ts";

solution(
  `Seed: abcde
Password start: 60
Password length: 8`,
  await Deno.readTextFile("./2026/8.txt"),
  (data) => {
    let offset = 100_000_000_000_000;

    data = data.trim().split("\n");
    let seed = data[0].split(": ")[1].split("");
    let start = +data[1].split(": ")[1] + offset;
    let len = +data[2].split(": ")[1];

    let steps = 1;
    let ll = seed.length;
    while (ll < start + len) {
      ll += steps;
      steps++;
    }

    function find(pos, len, step) {
      while (step > 0) {
        let step_start = len - step;
        let step_end = len - 1;
        if (pos < step_start || pos > step_end) {
          len -= step;
          step--;
          continue;
        }

        let in_step = pos - step_start;
        let orig = step - 1 + step - 1 - in_step;
        pos = orig;
        len -= step;
        step--;
      }
      return pos;
    }

    let res = [];
    for (let i = 0; i < len; i++) {
      res.push(seed[find(start + i - 1, ll, steps - 1)]);
    }

    return res.join("");
  },
  true,
);
