let data = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;

data = await Deno.readTextFile("./2026/7.txt");
data = data
  .trim()
  .split("\n")
  .map((line) => {
    if (line.includes("is at")) {
      let [id, loc] = line.trim().split(" is at ");
      return [id, "is_at", loc.split(",").map(Number)];
    } else if (line.includes("is between")) {
      let [id, loc] = line.trim().split(" is between ");
      return [id, "between", loc.split(" and ")];
    } else if (line.includes("from")) {
      let [id, loc] = line.trim().split(" is ");
      let [diff, from] = loc.split(" from ");
      return [id, "from", [diff.split(",").map(Number), from]];
    }
    return line;
  })
  .reduce((acc, item) => {
    acc[item[0]] = item.slice(1);
    return acc;
  }, {});

function solve() {
  let cache = {};
  let queue = ["SHOVEL"];

  while (queue.length) {
    let cur = queue.at(-1);

    let [op, ps] = data[cur];

    if (op === "between") {
      if (!(ps[0] in cache)) {
        queue.push(ps[0]);
      }
      if (!(ps[1] in cache)) {
        queue.push(ps[1]);
      }
      if (ps[0] in cache && ps[1] in cache) {
        queue.pop();
        let x = (cache[ps[0]][0] + cache[ps[1]][0]) / 2;
        let y = (cache[ps[0]][1] + cache[ps[1]][1]) / 2;
        cache[cur] = [x, y];
      }
    } else if (op === "from") {
      if (!(ps[1] in cache)) {
        queue.push(ps[1]);
      } else {
        queue.pop();
        cache[cur] = [cache[ps[1]][0] + ps[0][0], cache[ps[1]][1] + ps[0][1]];
      }
    } else if (op === "is_at") {
      queue.pop();
      cache[cur] = ps;
    } else {
      break;
    }
    // console.log(cache, queue);
  }

  return cache["SHOVEL"];
}

// console.log(data);
console.log(solve());
