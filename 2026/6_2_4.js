let data = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;

data = await Deno.readTextFile("./2026/6.txt");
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

// graph[1].coords.push([11, 20]);
// graph[2].coords.push([10, 22]);
// graph[3].coords.push([12, 20]);

graph[1].coords.push([47, 30]);
graph[2].coords.push([29, 59]);
graph[3].coords.push([56, 35]);

// 1. starting form any point known calculate 4 positions for each point
function dedupe(arr) {
  let arr_str = arr.map((item) => item.join("|"));
  let uniq_arr = Array.from(new Set(arr_str));
  let res = uniq_arr.map((item) => item.split("|").map((n) => parseInt(n)));
  return res;
}

function kk(point) {
  return `${point[0]}|${point[1]}`;
}

function dist(p1, p2) {
  return Math.abs(p1[0] - p2[0]) + Math.abs(p1[1] - p2[1]);
}

let queue = [1, 2, 3];
let visited = new Set([1, 2, 3]);
let usedPos = new Set(
  [graph[1].coords[0], graph[2].coords[0], graph[3].coords[0]].map(kk),
);

while (queue.length) {
  let cur = queue.shift();

  for (let to of graph[cur].cons) {
    if (visited.has(to)) continue;
    queue.push(to);
    visited.add(to);

    if (graph[to].fixed) {
      continue;
    }

    for (let [dx, dy] of [
      [-1, 0],
      [0, 1],
      [1, 0],
      [0, -1],
    ]) {
      for (let [x, y] of graph[cur].coords) {
        if (!usedPos.has([x + dx, y + dy])) {
          graph[to].coords.push([x + dx, y + dy]);
        }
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

function trim2(pidx) {
  let coords = graph[pidx].coords;
  let cons = graph[pidx].cons;
  let safe_coords = [];

  for (let p1 of coords) {
    let safe = false;

    for (let c of cons) {
      for (let p2 of graph[c].coords) {
        if (dist(p1, p2) === 1) {
          safe_coords.push(p1);
          safe = true;
          break;
        }
      }
      if (safe) {
        break;
      }
    }
  }

  console.log(safe_coords);
}

//
// 4--9--2
// |  |  |
// 1--6--5
// |  |  |
// 3--8--7
//

trim(1);
trim(2);
trim(3);
// trim(2026);

// function backtrack(from_id) {
//   if (graph[from_id].fixed) {
//     for (let to_id of graph[from_id].cons) {
//       if (!graph[to_id].fixed) {
//         backtrack(to_id);
//       }
//     }
//   }
// }
//
// backtrack(1);

// console.log(graph);
// console.log(graph[1]);
// console.log(graph[2]);
// console.log(graph[3]);
console.log(Object.keys(graph).length);
console.log(graph[2026]);
// console.log(graph[7]);

// 47,57 wrong
// 45,55 wrong
// 43,53 wrong
// 41,51 wrong
// 39,49 wrong
// 37,47 wrong
// 35,45 wrong
// 33,43 wrong
// 31,41 wrong
// 29,39 wrong
// 46,56 correct
