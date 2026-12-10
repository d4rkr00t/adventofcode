import { getNextDirs } from "../utils/getNextDirs.js";
import { solution } from "../utils/solution.ts";

solution(
  `F-7#F7
L.....
F..JF.
L..7..
F.....
L-J#LJ`,
  //   `..........
  // .|.F..|...
  // ..|....-..
  // ...L.F-..J
  // L...#...-.
  // .....-...|
  // ..7#L..|..
  // |.........
  // ..||..-.-.
  // ..........`,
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

    function get_cons(data, row, col) {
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

      if (con in valid_connections) {
        return con;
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
        return con;
      }
    }

    // initial repair
    while (queue.length) {
      let [row, col] = queue.shift();
      let con = get_cons(data, row, col);

      if (con) {
        data[row][col] = valid_connections[con];
        let new_points = getPoints(row, col);
        queue.push(...new_points);
      }
    }

    // full repair
    let dirs_from_fixed = {
      "|": [
        [-1, 0],
        [1, 0],
      ],
      "-": [
        [0, -1],
        [0, 1],
      ],
      F: [
        [0, 1],
        [1, 0],
      ],
      7: [
        [0, -1],
        [1, 0],
      ],
      L: [
        [0, 1],
        [-1, 0],
      ],
      J: [
        [0, -1],
        [-1, 0],
      ],
    };

    let tried = Array.from({ length: data.length }, (k, row) =>
      Array.from({ length: data[0].length }, (k2, col) =>
        data[row][col] === "." ? [] : null,
      ),
    );
    let visited = Array.from({ length: data.length }, (k, row) =>
      Array.from({ length: data[0].length }, (k2, col) => false),
    );
    let stack = [[0, 0]];
    let loops = 3;
    while (true) {
      loops--;
      let [row, col] = stack.at(-1);
      visited[row][col] = true;
      // Fixed point
      if (tried[row][col] === null) {
        let dirs = dirs_from_fixed[data[row][col]];
        for (let [rd, cd] of dirs) {
          let rr = row + rd;
          let cc = col + cd;
          if (!visited[rr]?.[cc] && data[rr]?.[cc] && data[rr]?.[cc] !== "#") {
            stack.push([rr, cc]);
          }
        }
        continue;
      }

      // Not fixed
      data[row][col] = ".";

      let possible = new Set(["|", "-", "F", "7", "L", "J"]);
      // can't connect top
      let top = data[row - 1]?.[col];
      if (["-", "L", "J", "#", undefined].includes(top)) {
        possible.delete("|");
        possible.delete("L");
        possible.delete("J");
      }
      let right = data[row][col + 1];
      if (["L", "F", "|", "#", undefined].includes(right)) {
        possible.delete("L");
        possible.delete("F");
        possible.delete("-");
      }
      let bottom = data[row + 1]?.[col];
      if (["-", "F", "7", "#", undefined].includes(bottom)) {
        possible.delete("F");
        possible.delete("|");
        possible.delete("7");
      }
      let left = data[row][col - 1];
      if (["J", "7", "|", "#", undefined].includes(left)) {
        possible.delete("7");
        possible.delete("J");
        possible.delete("|");
      }
      console.log(row, col, possible);

      if (loops === 0) {
        break;
      }
    }

    console.log(stack);
    console.log(tried);

    for (let line of data) {
      console.log(line.join(" "));
    }

    let res = price(data);
    return res;
  },
  false,
);

// F  -      7       #     F       7
// L (7,-)  (L,|,J) (F,7) (J,L)   (|,J)
// F (J,7)  (L,-,F)  J     F      (J,7,-)
// L (J,7,-)(L,F,-)  7    (|,L)   (?)
// F (J,-)  (F,7,|) (J,L) (F,7,|) (F,7,|)
// L  -      J       #     L       J
// F  -      7       #     F       7
// L (7,-)  (L,|,J) (F,7) (J,L)   (|,J)
// F (J,7)  (L,-,F)  J     F      (J,7,-)
// L (J,7,-)(L,F,-)  7    (|,L)   (?)
// F (J,-)  (F,7,|) (J,L) (F,7,|) (F,7,|)
// L  -      J       #     L       J
