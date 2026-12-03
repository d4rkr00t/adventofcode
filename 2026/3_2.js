let data = `#.###
.##.#
##.##
.#.#.
.##.#`;

// data = `.#...
// ....#
// .....
// #....
// ...#.`;
//
// data = `..#..
// .....
// #...#
// .....
// ..#..
// `;

data = await Deno.readTextFile("./2026/3.txt");
data = data
  .trim()
  .split("\n")
  .map((line) => line.trim().split(""));

// console.log(data);

let res = 0;

for (let row = 0; row < data.length; row++) {
  for (let col = 0; col < data[row].length; col++) {
    if (data[row][col] !== "#") {
      continue;
    }

    for (let row2 = row; row2 < data.length; row2++) {
      for (let col2 = col + 1; col2 < data[row2].length; col2++) {
        if (data[row2][col2] !== "#") {
          continue;
        }

        // p1.row === p2.row = a = 0
        // p2.row - p1.row = a = 1

        let dist_col = col2 - col;
        let dist_row = row2 - row;
        let dist = Math.ceil(Math.sqrt(dist_row ** 2 + dist_col ** 2));

        let btm_r_row = row2 + dist_col;
        let btm_r_col = col2 - dist_row;

        let btm_l_row = row + dist_col;
        let btm_l_col = col - dist_row;

        // console.log({
        //   dist,
        //   row,
        //   col,
        //   row2,
        //   col2,
        //   row3: btm_r_row,
        //   col3: btm_r_col,
        //   row4: btm_l_row,
        //   col4: btm_l_col,
        // });

        if (
          data[btm_r_row]?.[btm_r_col] === "#" &&
          data[btm_l_row]?.[btm_l_col] === "#"
        ) {
          res++;
        }
      }
    }
  }
}

console.log(res);
