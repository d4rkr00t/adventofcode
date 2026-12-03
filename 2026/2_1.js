let data = `roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv`;

data = await Deno.readTextFile("./2026/2.txt");
// data = "obbvb";
// data = "roygbv";
// data = "vbgyor";
// data = "vvvvvv";
//
data = data.trim().split("");

let field = ["r", "o", "y", "g", "b", "v"];
let pos = 0;
let dist = 0;
let i = 0;

while (i < data.length) {
  let next = data[i];
  // console.log(field[pos], next, dist);

  if (next == field[pos]) {
    pos = (pos + 1) % field.length;
    dist += 1;
    continue;
  }

  while (field[pos] !== next) {
    dist += 1;
    pos = (pos + 1) % field.length;
  }

  i++;
}

console.log(dist);
