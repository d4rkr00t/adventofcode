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
  graph[p] = graph[p] ?? { cons: [], fixed: false, coords: null };
  for (let t of con) {
    if (!graph[p].cons.includes(t)) {
      graph[p].cons.push(t);
    }
    graph[t] = graph[t] ?? { cons: [], fixed: false, coords: null };
    if (!graph[t].cons.includes(p)) {
      graph[t].cons.push(p);
    }
  }
}

function find_corners(graph) {
  let corners = [];

  for (let [key, val] of Object.entries(graph)) {
    if (val.cons.length === 2) {
      corners.push(+key);
    }
  }

  return corners;
}

function reset_graph(graph) {
  for (let key of Object.keys(graph)) {
    if (graph[key].fixed) {
      continue;
    }
    graph[key].coords = null;
  }
}

function shortest_path(graph, from, to) {
  let queue = [[from, [from]]];
  let visited = new Set([from]);
  while (queue.length) {
    let [cur, path] = queue.shift();
    if (cur === to) return path;

    for (let con of graph[cur].cons) {
      if (visited.has(con)) continue;
      visited.add(con);
      queue.push([con, [...path, con]]);
    }
  }
}

function arrange(graph, path, edge_node) {
  // build first edge
  let queue = [edge_node];
  let edge_node_idx = path.indexOf(edge_node);
  while (queue.length) {
    let cur = queue.shift();
    if (!graph[cur].coords) {
      let idx = path.indexOf(cur);
    }
  }

  console.log(graph);
  return true;
}

graph[1].fixed = true;
graph[2].fixed = true;
graph[3].fixed = true;

graph[1].coords = [11, 20];
graph[2].coords = [10, 22];
graph[3].coords = [12, 20];

let corners = find_corners(graph);
let c1_to_c2_p = shortest_path(graph, corners[0], corners[1]);
let c1_to_c3_p = shortest_path(graph, corners[0], corners[2]);
let c1_to_c4_p = shortest_path(graph, corners[0], corners[3]);
let paths = [c1_to_c2_p, c1_to_c3_p, c1_to_c4_p].toSorted(
  (a, b) => a.length - b.length,
);
let not_diag_paths = paths.slice(0, 2);

for (let path of not_diag_paths) {
  reset_graph(graph);

  let edge_dist = Infinity;
  let edge_pos = null;
  let edge_node = null;
  for (let p of path) {
    let dist = shortest_path(graph, 1, p);
    if (dist.length < edge_dist) {
      edge_dist = dist.length;
      edge_pos = [graph[1].coords[0] - dist.length, graph[1].coords[1]];
      edge_node = p;
    }
  }
  graph[edge_node].coords = edge_pos;

  let res = arrange(graph, path, edge_node);
  if (res) {
    console.log(graph[7].coords);
    console.log(graph[2026]?.coords);
    break;
  }
}

// console.log(graph);
// console.log(corners);
// console.log(c1_to_c2_p);
// console.log(c1_to_c3_p);
// console.log(c1_to_c4_p);
// console.log(paths);
// console.log(not_diag_paths);

// 4--9--2
// |  |  |
// 1--6--5
// |  |  |
// 3--8--7
