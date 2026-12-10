import { getNextDirs } from "../utils/getNextDirs.js";
import { solution } from "../utils/solution.ts";

solution(
  `..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`,
  await Deno.readTextFile("./2026/9.txt"),
  (data) => {
    data = data
      .trim()
      .split("\n")
      .map((line) => line.trim().split(""));

    let valid_connections = {
      10: "|", // -> 1010 -> 10
      5: "-", // -> 0101 -> 5
      6: "F", // -> 0110 -> 6
      3: "7", // -> 0011 -> 3
      12: "L", // -> 1100 -> 12
      9: "J", // -> 1001 -> 9
    };

    let con_price = {
      "|": 2,
      "-": 3,
      F: 5,
      7: 7,
      L: 11,
      J: 13,
      ".": 0,
      "#": 0,
    };

    let row_cost = 1;
    let col_cost = 1000;

    function safeSet(row, col, val) {
      if (data[row][col] === ".") {
        data[row][col] = val;
      }
    }

    function getPoints(row, col) {
      let points = [];
      for (let [r, c] of getNextDirs(row, col)) {
        if (data[r]?.[c] === ".") {
          points.push([r, c]);
        }
      }
      return points;
    }

    function price(data) {
      let cost = 0;
      for (let row = 0; row < data.length; row++) {
        for (let col = 0; col < data[row].length; col++) {
          let cur = data[row][col];
          let cur_cost = con_price[cur];
          if (!cur_cost) continue;
          let tmp = cur_cost * (1 + row * row_cost + col * col_cost);
          cost += tmp;
        }
      }
      return cost;
    }

    safeSet(0, 0, "F");
    safeSet(data.length - 1, 0, "L");
    safeSet(0, data[0].length - 1, "7");
    safeSet(data.length - 1, data[0].length - 1, "J");

    let queue = [];

    for (let row = 0; row < data.length; row++) {
      for (let col = 0; col < data[row].length; col++) {
        if (data[row][col] === ".") {
          continue;
        }
        queue.push(...getPoints(row, col));
      }
    }

    while (queue.length) {
      let [row, col] = queue.shift();
      let con = 0;

      if (["F", "7", "|"].includes(data[row - 1]?.[col])) {
        // must connect top
        con = con | (1 << 3);
      }

      if (["-", "J", "7"].includes(data[row][col + 1])) {
        // must connect right
        con = con | (1 << 2);
      }

      if (["J", "L", "|"].includes(data[row + 1]?.[col])) {
        // must connect bottom
        con = con | (1 << 1);
      }

      if (["-", "F", "L"].includes(data[row][col - 1])) {
        // must connect left
        con = con | 1;
      }

      // if (row === 0 && col === 1) {
      //   console.log("[0,1]", con, con.toString(2));
      // }

      if (con in valid_connections) {
        data[row][col] = valid_connections[con];
        let new_points = getPoints(row, col);
        queue.push(...new_points);
        // console.log(row, col, valid_connections[con], new_points);
        continue;
      }

      if (data[row - 1]?.[col] === ".") {
        con = con | (1 << 3);
      }

      if (data[row][col + 1] === ".") {
        con = con | (1 << 2);
      }

      if (data[row + 1]?.[col] === ".") {
        con = con | (1 << 1);
      }

      if (data[row][col - 1] === ".") {
        con = con | 1;
      }

      if (con in valid_connections) {
        data[row][col] = valid_connections[con];
        let new_points = getPoints(row, col);
        queue.push(...new_points);
        // console.log(row, col, valid_connections[con], new_points);
        continue;
      }
    }

    let res = price(data);

    // for (let line of data) {
    //   console.log(line.join(" "));
    // }

    return res;
  },
  true,
);
