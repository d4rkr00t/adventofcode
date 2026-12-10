import { getNextDirs } from "../utils/getNextDirs.js";
import { solution } from "../utils/solution.ts";

solution(
  `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`,
  await Deno.readTextFile("./2026/10.txt"),
  (data) => {
    data = data
      .trim()
      .split("\n\n")
      .map((region) =>
        region
          .trim()
          .split("\n")
          .map((line) => line.split("")),
      );

    function bfs([row, col], grid) {
      let queue = [[row, col, 0]];

      while (queue.length) {
        let [row, col, steps] = queue.shift();

        if (grid[row][col] === "S") return steps;
        grid[row][col] = "X";

        for (let [dx, dy] of getNextDirs(row, col)) {
          if (!grid[dx]?.[dy]) continue;
          if (grid[dx][dy] === "." || grid[dx][dy] === "S") {
            queue.push([dx, dy, steps + 1]);
          }
        }
      }

      // throw new Error("NOT FOUND!");
    }
    let res = 1;

    for (let reg of data) {
      let starting = [];
      let reg_tmp = 0;
      for (let row = 0; row < reg.length; row++) {
        for (let col = 0; col < reg[row].length; col++) {
          if (reg[row][col] === "@") {
            starting.push([row, col]);
          }
        }
      }

      for (let pos of starting) {
        reg_tmp += bfs(pos, reg);
      }

      res *= reg_tmp;
    }

    for (let line of data[0]) {
      console.log(line.join(" "));
    }

    return res;
  },
  true,
);
