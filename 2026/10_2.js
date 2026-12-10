import { getDist } from "../utils/getDist.js";
import { getNextDirs } from "../utils/getNextDirs.js";
import { solution } from "../utils/solution.ts";

import { PriorityQueue } from "jsr:@alg/priority-queue";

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

        if (grid[row][col] === "S") return [row, col];
        grid[row][col] = "X";

        for (let [dx, dy] of getNextDirs(row, col)) {
          if (!grid[dx]?.[dy]) continue;
          if (grid[dx][dy] === "." || grid[dx][dy] === "S") {
            queue.push([dx, dy, steps + 1]);
          }
        }
      }
    }

    function bfs2(robots, grid) {
      let queue = PriorityQueue.from([[robots, 0, -Infinity]], {
        gt: (a, b) => {
          let aa = a[2] + a[1];
          let bb = b[2] + b[1];
          return aa < bb;
        },
      });
      let visited = new Set();
      let get_visited_key = (robots) => {
        let k = [];

        for (let [row, col] of robots) {
          k.push(`${row},${col}`);
        }

        return k.join("|");
      };

      let visited_has = (robots) => {
        return visited.has(get_visited_key(robots));
      };

      let visited_add = (robots) => {
        return visited.add(get_visited_key(robots));
      };

      while (queue.length) {
        let [robots, steps, _curDist] = queue.pop();

        visited_add(robots);

        if (robots.every((r) => r[2])) {
          return steps;
        }

        for (let [dx, dy] of getNextDirs(0, 0)) {
          let next_robots = [];
          let dist = [];

          for (let [row, col, finished, tgt] of robots) {
            let rx = row + dx;
            let cy = col + dy;

            if (
              !finished &&
              (grid[rx]?.[cy] === "." ||
                grid[rx]?.[cy] === "S" ||
                grid[rx]?.[cy] === "X")
            ) {
              dist.push(getDist([rx, cy], tgt));
              next_robots.push([
                rx,
                cy,
                finished || grid[rx]?.[cy] === "S",
                tgt,
              ]);
            } else {
              next_robots.push([row, col, finished, tgt]);
              dist.push(getDist([row, col], tgt));
            }
          }

          if (!visited_has(next_robots)) {
            queue.push([next_robots, steps + 1, Math.max(...dist)]);
          }
        }
      }

      return Infinity;
    }

    let res = 1;

    for (let reg of data) {
      let starting = [];
      for (let row = 0; row < reg.length; row++) {
        for (let col = 0; col < reg[row].length; col++) {
          if (reg[row][col] === "@") {
            let tgt = bfs([row, col], reg);
            starting.push([row, col, false, tgt]);
          }
        }
      }

      let tmp = bfs2(starting, reg);
      res *= tmp;
      console.log(tmp);
    }

    for (let line of data[0]) {
      console.log(line.join(" "));
    }

    return res;
  },
  true,
);

// 848102400 - wrong
