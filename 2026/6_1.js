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
  graph[p] = graph[p] ?? [];
  for (let t of con) {
    graph[p].push(t);
    graph[t] = graph[t] ?? [];
    graph[t].push(p);
  }
}

function peel(graph) {
  while (Object.keys(graph).length > 1) {
    let to_delete = [];
    let min = Infinity;
    for (let [key, cons] of Object.entries(graph)) {
      if (cons.length < min) {
        to_delete = [];
        min = cons.length;
      }
      if (cons.length === min) {
        to_delete.push(key);
      }
    }

    // console.log(to_delete);

    for (let key of to_delete) {
      let cons = graph[key];
      delete graph[key];
      for (let c of cons ?? []) {
        graph[c] = graph[c].filter((cc) => cc != parseInt(key));
      }
    }

    // console.log(graph);
  }

  return Object.keys(graph);
}

// console.log(data);
// console.log(graph);
console.log(peel(graph));
