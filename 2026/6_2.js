let data = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;

// data = await Deno.readTextFile("./2026/6.txt");
data = data
  .trim()
  .split("\n")
  .map((line) => {
    let [left, right] = line.trim().split("-");
    return [parseInt(left), right.split(",").map((n) => parseInt(n))];
  });

let graph = {};

for (let [p, con] of data) {
  graph[p] = graph[p] ?? { cons: [], coords: [], fixed: false };
  for (let t of con) {
    graph[p].cons.push(t);
    graph[t] = graph[t] ?? { cons: [], coords: [], fixed: false };
    graph[t].cons.push(p);
  }
}

graph[1].fixed = true;
graph[2].fixed = true;
graph[3].fixed = true;

graph[1].coords.push([11, 20]);
graph[2].coords.push([10, 22]);
graph[3].coords.push([12, 20]);

// graph[1].coords.push([47, 30]);
// graph[2].coords.push([29, 59]);
// graph[3].coords.push([56, 35]);

// 1. starting form any point known calculate 4 positions for each point

function dedupe(arr) {
  let arr_str = arr.map((item) => item.join("|"));
  let uniq_arr = Array.from(new Set(arr_str));
  let res = uniq_arr.map((item) => item.split("|").map((n) => parseInt(n)));
  return res;
}

let queue = [1];
let visited = new Set([1]);

while (queue.length) {
  let cur = queue.shift();

  for (let to of graph[cur].cons) {
    if (visited.has(to)) continue;
    queue.push(to);
    visited.add(to);

    if (graph[to].fixed) {
      let to_coors = graph[to].coords[0];
      graph[cur].coords = graph[cur].coords.filter(([x, y]) => {
        let dist = Math.abs(x - to_coors[0]) + Math.abs(y - to_coors[1]);
        return dist === 1;
      });
      // need to fix all coords
      continue;
    }

    for (let [dx, dy] of [
      [-1, 0],
      [0, 1],
      [1, 0],
      [0, -1],
    ]) {
      for (let [x, y] of graph[cur].coords) {
        graph[to].coords.push([x + dx, y + dy]);
      }
    }
    graph[to].coords = dedupe(graph[to].coords);
  }
}

// 2. start from any of the other 2 and see remove incorrect positions

function trim(from) {
  let queue = [from];
  let visited = new Set([from]);

  while (queue.length) {
    let cur = queue.shift();
    // console.log(cur, graph[cur]);
    for (let to of graph[cur].cons) {
      if (visited.has(to)) continue;
      visited.add(to);
      queue.push(to);

      let safe_coords = [];
      for (let [tx, ty] of graph[to].coords) {
        for (let [x, y] of graph[cur].coords) {
          // if (graph[to].fixed) continue;
          let dist = Math.abs(x - tx) + Math.abs(y - ty);
          // console.log({ cur, x, y, to, tx, ty, dist });
          if (dist === 1) {
            safe_coords.push([tx, ty]);
          }
        }
        // console.log(to, safe_coords);
      }
      graph[to].coords = dedupe(safe_coords);
    }
    // break;
  }
}

// trim(2);
// trim(3);

// console.log(data);
console.log(graph);
// console.log(graph[1]);
// console.log(graph[2]);
// console.log(graph[3]);
console.log(Object.keys(graph).length);
console.log(graph[2026]);
