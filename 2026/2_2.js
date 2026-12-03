let data = `roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv`;

data = await Deno.readTextFile("./2026/2.txt");
// data = "obbvb";
// data = "roygbv";
// data = "vbgyor";
// data = "vvvvvv";
// data = "rybryb";
// data = "vrvbvg";
// data = "roygbvroygbvroygbv";

data = data.trim().split("");

let ddd = {
  r: ["v", "b", "g", "y", "o"],
  o: ["r", "v", "b", "g", "y"],
  y: ["o", "r", "v", "b", "g"],
  g: ["y", "o", "r", "v", "b"],
  b: ["g", "y", "o", "r", "v"],
  v: ["b", "g", "y", "o", "r"],
};
let field = ["r", "o", "y", "g", "b", "v"];
let pos = 0;
let dist = 0;
let i = 0;

let groups = data.reduce((acc, item) => {
  acc[item] = acc[item] ?? 0;
  acc[item] += 1;
  return acc;
}, {});

let start = "r";
let ordered = [start];

while (true) {
  let found = false;
  for (let next of ddd[start]) {
    if (next in groups && !ordered.includes(next)) {
      ordered.push(next);
      found = true;
      break;
    }
  }

  if (!found) {
    break;
  }
}

data = ordered.reduce((acc, item) => acc + item.repeat(groups[item]), "");

while (i < data.length) {
  let next = data[i];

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
