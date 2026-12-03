let data = `#.###
.##.#
##.##
.#.#.
.##.#`;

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

    // move left and check every other #
    for (let col2 = col + 1; col2 < data[row].length; col2++) {
      if (data[row][col2] !== "#") {
        continue;
      }
      let dist = col2 - col;

      if (data[row + dist]?.[col] === "#" && data[row + dist]?.[col2] === "#") {
        res++;
      }
    }
  }
}

console.log(res);
